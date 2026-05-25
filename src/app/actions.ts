"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceRoleSupabaseClient } from "@/lib/supabase/client";
import { getActiveSpace, getSessionContext, type Profile } from "@/lib/data";
import { toDbPaymentStatus } from "@/lib/status";
import { getTodayDateInput, isDateInputValue } from "@/lib/utils";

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
    redirect(`/login?sent=0&error=${encodeURIComponent(error.message)}`);
  }

  redirect(`/login?sent=1&email=${encodeURIComponent(email)}`);
}

export async function signOut() {
  const supabase = await createServerSupabaseClient();
  await supabase?.auth.signOut();
  redirect("/login");
}

export async function createBookingRequest(formData: FormData) {
  const { profile, supabase } = await getSessionContext();

  if (!supabase || !profile) {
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
  redirect(`/booking/${data.id}`);
}

export async function createRenterProfile(formData: FormData) {
  const { profile } = await requireAdmin();
  const serviceSupabase = createServiceRoleSupabaseClient();

  const email = readString(formData, "email").toLowerCase();
  const name = readString(formData, "name");
  const whatsappContact = readString(formData, "whatsappContact");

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
  const supabase = await createServerSupabaseClient();
  const bookingId = readString(formData, "bookingId");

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
  revalidatePath(`/booking/${bookingId}`);
}

export async function rejectBookingRequest(formData: FormData) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const bookingId = readString(formData, "bookingId");

  if (!supabase) {
    redirect("/admin?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase.from("bookings").update({ status: "not_approved" }).eq("id", bookingId);

  if (error) {
    redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath(`/booking/${bookingId}`);
}

export async function updatePaymentStatus(formData: FormData) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const bookingId = readString(formData, "bookingId");
  const paymentStatus = toDbPaymentStatus(readString(formData, "paymentStatus"));

  if (!supabase) {
    redirect("/admin?error=Supabase%20no%20configurado");
  }

  const { error } = await supabase.from("bookings").update({ payment_status: paymentStatus }).eq("id", bookingId);

  if (error) {
    redirect(`/admin?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath(`/booking/${bookingId}`);
}

export async function createManualBooking(formData: FormData) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const space = await getActiveSpace();

  if (!supabase) {
    redirect("/admin/calendar?error=Supabase%20no%20configurado");
  }

  const requesterName = readString(formData, "requesterName") || "Bloqueo interno";
  const bookingDate = readString(formData, "bookingDate");
  const isBlock = readString(formData, "isBlock") === "on";

  const { error } = await supabase.from("bookings").insert({
    booking_date: bookingDate,
    internal_notes: readString(formData, "internalNotes") || null,
    payment_status: toDbPaymentStatus(readString(formData, "paymentStatus")),
    quoted_amount: space.pricing.amount,
    quoted_currency: space.pricing.currency,
    quoted_offer_label: isBlock ? "Bloqueo interno" : space.pricing.label,
    quoted_offer_type: space.pricing.type,
    requester_contact_snapshot: readString(formData, "requesterContact") || null,
    requester_name_snapshot: requesterName,
    source: "internal_manual",
    space_id: space.id,
    status: isBlock ? "booked" : "booked",
  });

  if (error) {
    redirect(`/admin/calendar?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/admin");
  revalidatePath("/admin/calendar");
}

export async function updateSpaceSettings(formData: FormData) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const space = await getActiveSpace();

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
  revalidatePath("/admin");
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

export async function updateGuideSection(formData: FormData) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const sectionId = readString(formData, "sectionId");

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

  revalidatePath("/");
  revalidatePath("/admin/guide");
}

export async function addGuideSection(formData: FormData) {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  const space = await getActiveSpace();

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

  revalidatePath("/");
  revalidatePath("/admin/guide");
  redirect("/admin/guide?created=1");
}
