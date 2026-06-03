"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/client";
import { getActiveSpace, getSessionContext, type Profile } from "@/lib/data";
import { getSpacePath } from "@/lib/routes";
import { notifyTelegramBookingRequest } from "@/lib/telegram-notifications";
import { toDbPaymentStatus } from "@/lib/status";
import { getTodayDateInput, isDateInputValue } from "@/lib/utils";
import { isLocalMode } from "@/lib/env";
import type { Currency, GuideVisibility } from "@/lib/domain";
import {
  acceptLocalBookingRequest,
  addLocalGuideSection,
  clearLocalPersona,
  createLocalBookingRequest,
  createLocalManualBooking,
  createLocalRenterProfile,
  deleteLocalBookingThatShouldNotCount,
  rejectLocalBookingRequest,
  setLocalPersona,
  updateLocalGuideSection,
  updateLocalPaymentStatus,
  updateLocalSpaceSettings,
} from "@/lib/local-store";

function readString(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

async function getBaseUrl() {
  const headerStore = await headers();
  const host = headerStore.get("x-forwarded-host") ?? headerStore.get("host");
  const protocol = headerStore.get("x-forwarded-proto") ?? "http";

  if (!host) {
    return "http://localhost:3000";
  }

  return `${protocol}://${host}`;
}

async function requireAdmin() {
  const context = await getSessionContext();

  if (!context.profile || context.profile.role !== "admin") {
    redirect("/login?next=/admin");
  }

  return context as typeof context & { profile: Profile & { role: "admin" } };
}

function redirectToRequestError(message: string): never {
  redirect(`/request?error=${encodeURIComponent(message)}`);
}

function getSafeAdminReturnPath(value: string) {
  if (value === "/admin" || value.startsWith("/admin/")) {
    return value;
  }

  return "/admin";
}

function getSafeLocalReturnPath(value: string) {
  if (value.startsWith("/") && !value.startsWith("//")) {
    return value;
  }

  return "/";
}

function localErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : "No pudimos guardar el cambio local.";
}

export async function localSignIn(formData: FormData) {
  if (!isLocalMode()) {
    redirect("/login");
  }

  const personaId = readString(formData, "personaId");
  const next = getSafeLocalReturnPath(readString(formData, "next") || "/");

  try {
    await setLocalPersona(personaId);
  } catch (error) {
    redirect(`/login?error=${encodeURIComponent(localErrorMessage(error))}`);
  }

  redirect(next);
}

export async function requestMagicLink(formData: FormData) {
  const email = readString(formData, "email").toLowerCase();
  const next = readString(formData, "next") || "/";
  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect(`/login?sent=0&error=${encodeURIComponent("Falta configurar Supabase.")}`);
  }

  const baseUrl = await getBaseUrl();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: {
      emailRedirectTo: `${baseUrl}/auth/callback?next=${encodeURIComponent(next)}`,
      shouldCreateUser: false,
    },
  });

  if (error) {
    const message =
      error.message.toLowerCase().includes("signups not allowed for otp")
        ? "Este correo todavía no puede recibir un link de acceso. Avísale al admin para que active tu cuenta."
        : error.message;
    redirect(`/login?sent=0&error=${encodeURIComponent(message)}`);
  }

  redirect(`/login?sent=1&email=${encodeURIComponent(email)}`);
}

export async function signOut() {
  if (isLocalMode()) {
    await clearLocalPersona();
    redirect("/login");
  }

  const supabase = await createServerSupabaseClient();
  await supabase?.auth.signOut();
  redirect("/login");
}

export async function createBookingRequest(formData: FormData) {
  const { profile, supabase } = await getSessionContext();

  if (!profile) {
    redirect("/login?next=/request");
  }

  const space = await getActiveSpace();
  const bookingDate = readString(formData, "bookingDate");
  const note = readString(formData, "note");
  const today = getTodayDateInput(space.timezone);

  if (!isDateInputValue(bookingDate)) {
    redirectToRequestError("Elige una fecha válida.");
  }

  if (bookingDate < today) {
    redirectToRequestError("Elige una fecha de hoy o futura.");
  }

  if (isLocalMode()) {
    let bookingId = "";

    try {
      bookingId = await createLocalBookingRequest({ bookingDate, note, profile });
    } catch (error) {
      redirectToRequestError(localErrorMessage(error));
    }

    revalidatePath("/");
    await notifyTelegramBookingRequest({
      adminUrl: `${await getBaseUrl()}/admin`,
      bookingDate,
      bookingId,
      note,
      quotedAmount: space.pricing.amount,
      quotedCurrency: space.pricing.currency,
      quotedOfferLabel: space.pricing.label,
      requesterContact: profile.whatsappContact ?? profile.email,
      requesterName: profile.name,
      spaceName: space.name,
    });
    redirect(`/booking/${bookingId}`);
  }

  if (!supabase) {
    redirect("/login?next=/request");
  }

  const { data: isAvailable, error: availabilityError } = await supabase.rpc("is_booking_date_available", {
    target_booking_date: bookingDate,
    target_space_id: space.id,
  });

  if (availabilityError) {
    redirectToRequestError(availabilityError.message);
  }

  if (!isAvailable) {
    redirectToRequestError("Ese día ya no está disponible. Elige otra fecha.");
  }

  const { data, error } = await supabase
    .from("bookings")
    .insert({
      booking_date: bookingDate,
      note: note || null,
      quoted_amount: space.pricing.amount,
      quoted_currency: space.pricing.currency,
      quoted_offer_label: space.pricing.label,
      quoted_offer_type: space.pricing.type,
      requester_contact_snapshot: profile.whatsappContact,
      requester_name_snapshot: profile.name,
      requester_user_id: profile.id,
      space_id: space.id,
    })
    .select("id")
    .single();

  if (error) {
    redirect(`/request?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/");
  await notifyTelegramBookingRequest({
    adminUrl: `${await getBaseUrl()}/admin`,
    bookingDate,
    bookingId: data.id,
    note,
    quotedAmount: space.pricing.amount,
    quotedCurrency: space.pricing.currency,
    quotedOfferLabel: space.pricing.label,
    requesterContact: profile.whatsappContact ?? profile.email,
    requesterName: profile.name,
    spaceName: space.name,
  });
  redirect(`/booking/${data.id}`);
}

export async function createRenterProfile(formData: FormData) {
  const { profile } = await requireAdmin();

  const email = readString(formData, "email").toLowerCase();
  const name = readString(formData, "name");
  const whatsappContact = readString(formData, "whatsappContact");

  if (isLocalMode()) {
    try {
      await createLocalRenterProfile({ createdBy: profile.id, email, name, whatsappContact });
    } catch (error) {
      redirect(`/admin/users?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/admin");
    revalidatePath("/admin/users");
    redirect("/admin/users?created=1");
  }

  const serviceSupabase = createServiceRoleSupabaseClient();

  const { data: createdUser, error: createUserError } = await serviceSupabase.auth.admin.createUser({
    email,
    email_confirm: true,
  });

  const duplicateUser = createUserError?.message.toLowerCase().includes("already");
  let user = createdUser.user;

  if (duplicateUser) {
    const { data: users, error: listError } = await serviceSupabase.auth.admin.listUsers();

    if (listError) {
      redirect(`/admin/users?error=${encodeURIComponent(listError.message)}`);
    }

    user = users.users.find((candidate) => candidate.email?.toLowerCase() === email) ?? null;
  } else if (createUserError) {
    redirect(`/admin/users?error=${encodeURIComponent(createUserError.message)}`);
  }

  if (!user?.email) {
    redirect(`/admin/users?error=${encodeURIComponent("No se pudo crear el usuario.")}`);
  }

  const { error } = await serviceSupabase.from("profiles").upsert({
    created_by: profile.id,
    email: user.email,
    id: user.id,
    name,
    role: "renter",
    whatsapp_contact: whatsappContact || null,
  });

  if (error) {
    redirect(`/admin/users?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/users");
  redirect("/admin/users?created=1");
}

export async function acceptBookingRequest(formData: FormData) {
  await requireAdmin();
  const bookingId = readString(formData, "bookingId");

  if (isLocalMode()) {
    try {
      await acceptLocalBookingRequest(bookingId);
    } catch (error) {
      redirect(`/admin?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/admin");
    revalidatePath("/");
    revalidatePath(`/booking/${bookingId}`);
    return;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase.rpc("accept_booking_request", {
    target_booking_id: bookingId,
  });

  if (error) {
    redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/booking/${bookingId}`);
}

export async function rejectBookingRequest(formData: FormData) {
  await requireAdmin();
  const bookingId = readString(formData, "bookingId");

  if (isLocalMode()) {
    try {
      await rejectLocalBookingRequest(bookingId);
    } catch (error) {
      redirect(`/admin?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/admin");
    revalidatePath("/");
    revalidatePath(`/booking/${bookingId}`);
    return;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase.from("bookings").update({ status: "not_approved" }).eq("id", bookingId);

  if (error) {
    redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/booking/${bookingId}`);
}

export async function updatePaymentStatus(formData: FormData) {
  await requireAdmin();
  const bookingId = readString(formData, "bookingId");
  const paymentStatus = toDbPaymentStatus(readString(formData, "paymentStatus"));

  if (isLocalMode()) {
    try {
      await updateLocalPaymentStatus(bookingId, paymentStatus);
    } catch (error) {
      redirect(`/admin?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/admin");
    revalidatePath("/");
    revalidatePath(`/booking/${bookingId}`);
    return;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase.from("bookings").update({ payment_status: paymentStatus }).eq("id", bookingId);

  if (error) {
    redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath("/");
  revalidatePath(`/booking/${bookingId}`);
}

export async function deleteBookingThatShouldNotCount(formData: FormData) {
  await requireAdmin();
  const bookingId = readString(formData, "bookingId");
  const deletionNote = readString(formData, "deletionNote");
  const returnTo = getSafeAdminReturnPath(readString(formData, "returnTo"));

  if (isLocalMode()) {
    try {
      await deleteLocalBookingThatShouldNotCount(bookingId, deletionNote);
    } catch (error) {
      redirect(`${returnTo}?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/calendar");
    revalidatePath(`/booking/${bookingId}`);
    redirect(returnTo);
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect(`${returnTo}?error=Supabase%20no%20configurado`);
  }

  const { error } = await supabase.rpc("delete_booking_that_should_not_count", {
    deletion_note: deletionNote || null,
    target_booking_id: bookingId,
  });

  if (error) {
    redirect(`${returnTo}?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath("/admin/calendar");
  revalidatePath(`/booking/${bookingId}`);
  redirect(returnTo);
}

export async function createManualBooking(formData: FormData) {
  await requireAdmin();
  const space = await getActiveSpace();
  const bookingDate = readString(formData, "bookingDate");
  const isBlock = readString(formData, "isBlock") === "on";
  const manualRequesterContact = readString(formData, "requesterContact");
  const manualRequesterName = readString(formData, "requesterName");
  const requesterUserId = readString(formData, "requesterUserId");

  if (isLocalMode()) {
    try {
      await createLocalManualBooking({
        bookingDate,
        internalNotes: readString(formData, "internalNotes"),
        isBlock,
        paymentStatus: readString(formData, "paymentStatus"),
        requesterContact: manualRequesterContact,
        requesterName: manualRequesterName,
        requesterUserId: requesterUserId || null,
      });
    } catch (error) {
      redirect(`/admin/calendar?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/admin");
    revalidatePath("/admin/calendar");
    revalidatePath("/");
    revalidatePath("/request");
    return;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin/calendar?error=Supabase%20no%20configurado");
  }

  let linkedRequester: { email: string; id: string; name: string; whatsapp_contact: string | null } | null = null;

  if (requesterUserId) {
    const { data, error } = await supabase
      .from("profiles")
      .select("email, id, name, whatsapp_contact")
      .eq("id", requesterUserId)
      .eq("role", "renter")
      .maybeSingle();

    if (error) {
      redirect(`/admin/calendar?error=${encodeURIComponent(error.message)}`);
    }

    if (!data) {
      redirect(`/admin/calendar?error=${encodeURIComponent("No encontramos ese usuario para vincular la reserva.")}`);
    }

    linkedRequester = data;
  }

  const requesterName = manualRequesterName || linkedRequester?.name || (isBlock ? "Bloqueo interno" : "Reserva manual");
  const requesterContact = manualRequesterContact || linkedRequester?.whatsapp_contact || linkedRequester?.email || "";

  const { error } = await supabase.from("bookings").insert({
    booking_date: bookingDate,
    internal_notes: readString(formData, "internalNotes") || null,
    payment_status: toDbPaymentStatus(readString(formData, "paymentStatus")),
    quoted_amount: space.pricing.amount,
    quoted_currency: space.pricing.currency,
    quoted_offer_label: isBlock ? "Bloqueo interno" : space.pricing.label,
    quoted_offer_type: space.pricing.type,
    requester_contact_snapshot: requesterContact || null,
    requester_name_snapshot: requesterName,
    requester_user_id: linkedRequester?.id ?? null,
    source: "internal_manual",
    space_id: space.id,
    status: isBlock ? "booked" : "booked",
  });

  if (error) {
    redirect(`/admin/calendar?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/calendar");
  revalidatePath("/");
  revalidatePath("/request");
}

export async function updateSpaceSettings(formData: FormData) {
  await requireAdmin();
  const space = await getActiveSpace();
  const currentSpacePath = getSpacePath(space);
  const nextSpacePath = getSpacePath({ name: readString(formData, "name") });

  if (isLocalMode()) {
    try {
      await updateLocalSpaceSettings({
        activePricingAmount: Number(readString(formData, "activePricingAmount")),
        activePricingCurrency: readString(formData, "activePricingCurrency") as Currency,
        activePricingLabel: readString(formData, "activePricingLabel"),
        description: readString(formData, "description"),
        includedAmenities: readString(formData, "includedAmenities"),
        name: readString(formData, "name"),
        privateAddress: readString(formData, "privateAddress"),
        publicLocation: readString(formData, "publicLocation"),
        timezone: readString(formData, "timezone"),
        whatsappContactLabel: readString(formData, "whatsappContactLabel"),
        whatsappPhone: readString(formData, "whatsappPhone"),
        whatsappPrefilledMessage: readString(formData, "whatsappPrefilledMessage"),
      });
    } catch (error) {
      redirect(`/admin/settings?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath("/");
    revalidatePath(currentSpacePath);
    revalidatePath(nextSpacePath);
    revalidatePath("/admin");
    revalidatePath("/admin/settings");
    redirect("/admin/settings?saved=1");
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin/settings?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase
    .from("spaces")
    .update({
      active_pricing_amount: Number(readString(formData, "activePricingAmount")),
      active_pricing_currency: readString(formData, "activePricingCurrency") as "MXN" | "USD" | "BTC",
      active_pricing_label: readString(formData, "activePricingLabel"),
      description: readString(formData, "description"),
      included_amenities: readString(formData, "includedAmenities"),
      name: readString(formData, "name"),
      private_address: readString(formData, "privateAddress"),
      public_location: readString(formData, "publicLocation"),
      timezone: readString(formData, "timezone"),
      whatsapp_contact_label: readString(formData, "whatsappContactLabel"),
      whatsapp_phone: readString(formData, "whatsappPhone"),
      whatsapp_prefilled_message: readString(formData, "whatsappPrefilledMessage"),
    })
    .eq("id", space.id);

  if (error) {
    redirect(`/admin/settings?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/");
  revalidatePath(currentSpacePath);
  revalidatePath(nextSpacePath);
  revalidatePath("/admin");
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

export async function updateGuideSection(formData: FormData) {
  await requireAdmin();
  const space = await getActiveSpace();
  const sectionId = readString(formData, "sectionId");

  if (isLocalMode()) {
    try {
      await updateLocalGuideSection({
        body: readString(formData, "body"),
        sectionId,
        sortOrder: Number(readString(formData, "sortOrder")),
        title: readString(formData, "title"),
        visibility: readString(formData, "visibility") as GuideVisibility,
      });
    } catch (error) {
      redirect(`/admin/guide?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath(getSpacePath(space));
    revalidatePath("/admin/guide");
    return;
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin/guide?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase
    .from("guide_sections")
    .update({
      body: readString(formData, "body"),
      sort_order: Number(readString(formData, "sortOrder")),
      title: readString(formData, "title"),
      visibility: readString(formData, "visibility") as "public_summary" | "approved_booking_only",
    })
    .eq("id", sectionId);

  if (error) {
    redirect(`/admin/guide?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(getSpacePath(space));
  revalidatePath("/admin/guide");
}

export async function addGuideSection(formData: FormData) {
  await requireAdmin();
  const space = await getActiveSpace();

  if (isLocalMode()) {
    try {
      await addLocalGuideSection({
        body: readString(formData, "body"),
        sortOrder: Number(readString(formData, "sortOrder")) || 99,
        title: readString(formData, "title"),
        visibility: readString(formData, "visibility") as GuideVisibility,
      });
    } catch (error) {
      redirect(`/admin/guide?error=${encodeURIComponent(localErrorMessage(error))}`);
    }

    revalidatePath(getSpacePath(space));
    revalidatePath("/admin/guide");
    redirect("/admin/guide?created=1");
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    redirect("/admin/guide?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase.from("guide_sections").insert({
    body: readString(formData, "body"),
    sort_order: Number(readString(formData, "sortOrder")) || 99,
    space_id: space.id,
    title: readString(formData, "title"),
    visibility: readString(formData, "visibility") as "public_summary" | "approved_booking_only",
  });

  if (error) {
    redirect(`/admin/guide?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath(getSpacePath(space));
  revalidatePath("/admin/guide");
  redirect("/admin/guide?created=1");
}
