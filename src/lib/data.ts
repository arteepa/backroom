import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { paraleloSpace, sampleBookings, starterGuideSections } from "@/lib/seed-data";
import { toBookingStatus, toPaymentStatus } from "@/lib/status";
import type { Booking, GuideSection, Space } from "@/lib/domain";
import { isLocalMode } from "@/lib/env";
import {
  getLocalActiveSpace,
  getLocalBookingById,
  getLocalBookingDateAvailability,
  getLocalBookingsForRequester,
  getLocalBookings,
  getLocalGuideSections,
  getLocalProfiles,
  getLocalSessionProfile,
} from "@/lib/local-store";

export type Profile = {
  email: string;
  id: string;
  name: string;
  role: "admin" | "renter";
  whatsappContact: string | null;
};

function mapSpace(row: {
  active_pricing_amount: number;
  active_pricing_currency: "MXN" | "USD" | "BTC";
  active_pricing_label: string;
  active_pricing_type: "full_day";
  description: string;
  id: string;
  included_amenities: string;
  name: string;
  private_address: string;
  public_location: string;
  timezone: string;
  whatsapp_contact_label: string;
  whatsapp_phone: string;
  whatsapp_prefilled_message: string;
}): Space {
  return {
    description: row.description,
    id: row.id,
    includedAmenities: row.included_amenities,
    name: row.name,
    pricing: {
      amount: Number(row.active_pricing_amount),
      currency: row.active_pricing_currency,
      label: row.active_pricing_label,
      type: row.active_pricing_type,
    },
    privateAddress: row.private_address,
    publicLocation: row.public_location,
    timezone: row.timezone,
    whatsapp: {
      contactLabel: row.whatsapp_contact_label,
      phone: row.whatsapp_phone,
      prefilledMessage: row.whatsapp_prefilled_message,
    },
  };
}

function mapBooking(row: {
  booking_date: string;
  deleted_at: string | null;
  deleted_reason: "should_not_count" | null;
  id: string;
  note: string | null;
  payment_status: "unpaid" | "paid";
  quoted_amount: number;
  quoted_currency: "MXN" | "USD" | "BTC";
  quoted_offer_label: string;
  requester_contact_snapshot: string | null;
  requester_name_snapshot: string;
  requester_user_id: string | null;
  source: "renter_request" | "internal_manual";
  status: "pending_approval" | "booked" | "not_approved" | "canceled";
}): Booking {
  return {
    date: row.booking_date,
    deletedAt: row.deleted_at ?? undefined,
    deletedReason: row.deleted_reason ?? undefined,
    id: row.id,
    note: row.note ?? undefined,
    paymentStatus: toPaymentStatus(row.payment_status),
    quotedAmount: Number(row.quoted_amount),
    quotedCurrency: row.quoted_currency,
    quotedOfferLabel: row.quoted_offer_label,
    requesterContact: row.requester_contact_snapshot ?? "",
    requesterName: row.requester_name_snapshot,
    requesterUserId: row.requester_user_id,
    source: row.source,
    status: toBookingStatus(row.status),
  };
}

export const getSessionContext = cache(async () => {
  if (isLocalMode()) {
    const profile = await getLocalSessionProfile();

    return {
      profile,
      supabase: null,
      user: profile ? { email: profile.email, id: profile.id } : null,
    };
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return { profile: null, supabase: null, user: null };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { profile: null, supabase, user: null };
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle();

  return {
    profile: profile
      ? ({
          email: profile.email,
          id: profile.id,
          name: profile.name,
          role: profile.role,
          whatsappContact: profile.whatsapp_contact,
        } satisfies Profile)
      : null,
    supabase,
    user,
  };
});

export const getActiveSpace = cache(async () => {
  if (isLocalMode()) {
    return getLocalActiveSpace();
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return paraleloSpace;
  }

  const { data } = await supabase.from("spaces").select("*").eq("status", "active").limit(1).maybeSingle();

  return data ? mapSpace(data) : paraleloSpace;
});

export async function getGuideSections(spaceId: string, includeApprovedOnly = false): Promise<GuideSection[]> {
  if (isLocalMode()) {
    return getLocalGuideSections(includeApprovedOnly);
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    return includeApprovedOnly
      ? starterGuideSections
      : starterGuideSections.filter((section) => section.visibility === "public_summary");
  }

  let query = supabase.from("guide_sections").select("*").eq("space_id", spaceId).order("sort_order");

  if (!includeApprovedOnly) {
    query = query.eq("visibility", "public_summary");
  }

  const { data } = await query;

  return (data ?? []).map((section) => ({
    content: section.body,
    id: section.id,
    order: section.sort_order,
    title: section.title,
    visibility: section.visibility,
  }));
}

export async function getBookings() {
  const { profile, supabase } = await getSessionContext();

  if (isLocalMode()) {
    return getLocalBookings(profile);
  }

  if (!supabase) {
    return sampleBookings;
  }

  if (!profile) {
    return [];
  }

  let query = supabase.from("bookings").select("*").is("deleted_at", null).order("booking_date", { ascending: true });

  if (profile.role !== "admin") {
    query = query.eq("requester_user_id", profile.id);
  }

  const { data } = await query;

  return (data ?? []).map(mapBooking);
}

export async function getRenterBookings(profileId: string) {
  const { supabase } = await getSessionContext();

  if (isLocalMode()) {
    return getLocalBookingsForRequester(profileId);
  }

  if (!supabase) {
    return sampleBookings
      .filter((booking) => !booking.deletedAt)
      .filter((booking) => booking.requesterUserId === profileId)
      .sort((a, b) => a.date.localeCompare(b.date));
  }

  const { data } = await supabase
    .from("bookings")
    .select("*")
    .is("deleted_at", null)
    .eq("requester_user_id", profileId)
    .order("booking_date", { ascending: true });

  return (data ?? []).map(mapBooking);
}

export async function getBookingDateAvailability(spaceId: string, dates: string[]) {
  if (isLocalMode()) {
    return getLocalBookingDateAvailability(dates);
  }

  const supabase = await createServerSupabaseClient();

  if (!supabase) {
    const bookedDates = new Set(sampleBookings.filter((booking) => booking.status === "Booked").map((booking) => booking.date));

    return dates.map((date) => ({
      date,
      isAvailable: !bookedDates.has(date),
    }));
  }

  return Promise.all(
    dates.map(async (date) => {
      const { data, error } = await supabase.rpc("is_booking_date_available", {
        target_booking_date: date,
        target_space_id: spaceId,
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        date,
        isAvailable: Boolean(data),
      };
    }),
  );
}

export async function getBookingById(id: string) {
  const { profile, supabase } = await getSessionContext();

  if (isLocalMode()) {
    return getLocalBookingById(id, profile);
  }

  if (!supabase) {
    return sampleBookings.find((booking) => booking.id === id) ?? sampleBookings[1] ?? null;
  }

  if (!profile) {
    return null;
  }

  const { data } = await supabase.from("bookings").select("*").eq("id", id).maybeSingle();

  return data ? mapBooking(data) : null;
}

export async function getProfiles() {
  const { profile, supabase } = await getSessionContext();

  if (isLocalMode()) {
    return getLocalProfiles(profile);
  }

  if (!supabase || profile?.role !== "admin") {
    return [];
  }

  const { data } = await supabase.from("profiles").select("*").order("created_at", { ascending: false });

  return (data ?? []).map((row) => ({
    email: row.email,
    id: row.id,
    name: row.name,
    role: row.role,
    whatsappContact: row.whatsapp_contact,
  }));
}
