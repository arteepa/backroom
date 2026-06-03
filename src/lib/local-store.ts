import { randomUUID } from "crypto";
import { promises as fs } from "fs";
import path from "path";
import { cookies } from "next/headers";
import { paraleloSpace, sampleBookings, starterGuideSections } from "@/lib/seed-data";
import type { Booking, Currency, GuideSection, GuideVisibility, PaymentStatus, Space } from "@/lib/domain";

export const LOCAL_PERSONA_COOKIE = "backroom-local-persona";

export type LocalProfile = {
  email: string;
  id: string;
  name: string;
  role: "admin" | "renter";
  whatsappContact: string | null;
};

type LocalBooking = Booking & {
  internalNotes?: string;
  requesterUserId: string | null;
  source: "renter_request" | "internal_manual";
};

type LocalState = {
  bookings: LocalBooking[];
  guideSections: GuideSection[];
  profiles: LocalProfile[];
  space: Space;
  version: 1;
};

const localStateDir = path.join(process.cwd(), ".backroom-local");
const localStatePath = path.join(localStateDir, "state.json");

const initialProfiles: LocalProfile[] = [
  {
    email: "admin@backroom.local",
    id: "local-admin",
    name: "Admin Local",
    role: "admin",
    whatsappContact: "WhatsApp: +52 662 000 0000",
  },
  {
    email: "ana@backroom.local",
    id: "local-renter-ana",
    name: "Ana Lopez",
    role: "renter",
    whatsappContact: "WhatsApp: +52 662 000 0001",
  },
  {
    email: "carlos@backroom.local",
    id: "local-renter-carlos",
    name: "Carlos Ruiz",
    role: "renter",
    whatsappContact: "WhatsApp: +52 662 000 0002",
  },
];

const publicGuideSections: GuideSection[] = [
  {
    content:
      "Espacio privado de dia completo para trabajar, grabar o tener una junta pequena. La direccion exacta se comparte cuando la reserva queda aprobada.",
    id: "public-summary",
    order: 0,
    title: "Resumen publico",
    visibility: "public_summary",
  },
  {
    content:
      "El anfitrion confirma la solicitud antes de bloquear la fecha. Si necesitas algo especial, puedes escribir por WhatsApp.",
    id: "public-process",
    order: 1,
    title: "Como funciona",
    visibility: "public_summary",
  },
];

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function createInitialState(): LocalState {
  const guideSections = [...clone(publicGuideSections), ...clone(starterGuideSections).map((section) => ({
    ...section,
    order: section.order + publicGuideSections.length,
  }))];

  return {
    bookings: clone(sampleBookings).map((booking) => ({
      ...booking,
      requesterUserId: booking.requesterUserId ?? null,
      source: booking.source ?? "renter_request",
    })),
    guideSections,
    profiles: clone(initialProfiles),
    space: clone(paraleloSpace),
    version: 1,
  };
}

async function writeState(state: LocalState) {
  await fs.mkdir(localStateDir, { recursive: true });
  await fs.writeFile(localStatePath, `${JSON.stringify(state, null, 2)}\n`, "utf8");
}

async function readState(): Promise<LocalState> {
  try {
    const rawState = await fs.readFile(localStatePath, "utf8");
    return JSON.parse(rawState) as LocalState;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }

    const initialState = createInitialState();
    await writeState(initialState);
    return initialState;
  }
}

async function updateState(updater: (state: LocalState) => void | Promise<void>) {
  const state = await readState();
  await updater(state);
  await writeState(state);
  return state;
}

function findBooking(state: LocalState, bookingId: string) {
  const booking = state.bookings.find((candidate) => candidate.id === bookingId);

  if (!booking) {
    throw new Error("No encontramos esa reserva en el demo local.");
  }

  return booking;
}

function isDateBooked(state: LocalState, bookingDate: string, exceptBookingId?: string) {
  return state.bookings.some(
    (booking) =>
      !booking.deletedAt &&
      booking.id !== exceptBookingId &&
      booking.date === bookingDate &&
      booking.status === "Booked",
  );
}

function normalizePaymentStatus(paymentStatus: string): PaymentStatus {
  return paymentStatus === "paid" || paymentStatus === "Paid" ? "Paid" : "Unpaid";
}

export async function getLocalPersonas() {
  const state = await readState();
  return state.profiles;
}

export async function setLocalPersona(personaId: string) {
  const state = await readState();
  const profile = state.profiles.find((candidate) => candidate.id === personaId);

  if (!profile) {
    throw new Error("Ese perfil local no existe.");
  }

  const cookieStore = await cookies();
  cookieStore.set(LOCAL_PERSONA_COOKIE, personaId, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
  });
}

export async function clearLocalPersona() {
  const cookieStore = await cookies();
  cookieStore.delete(LOCAL_PERSONA_COOKIE);
}

export async function getLocalSessionProfile() {
  const cookieStore = await cookies();
  const personaId = cookieStore.get(LOCAL_PERSONA_COOKIE)?.value;

  if (!personaId) {
    return null;
  }

  const state = await readState();
  return state.profiles.find((profile) => profile.id === personaId) ?? null;
}

export async function getLocalActiveSpace() {
  const state = await readState();
  return state.space;
}

export async function getLocalGuideSections(includeApprovedOnly = false) {
  const state = await readState();
  return state.guideSections
    .filter((section) => includeApprovedOnly || section.visibility === "public_summary")
    .sort((a, b) => a.order - b.order);
}

export async function getLocalBookings(profile: LocalProfile | null) {
  const state = await readState();

  if (!profile) {
    return [];
  }

  return state.bookings
    .filter((booking) => !booking.deletedAt)
    .filter((booking) => profile.role === "admin" || booking.requesterUserId === profile.id)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getLocalBookingsForRequester(profileId: string) {
  const state = await readState();

  return state.bookings
    .filter((booking) => !booking.deletedAt)
    .filter((booking) => booking.requesterUserId === profileId)
    .sort((a, b) => a.date.localeCompare(b.date));
}

export async function getLocalBookingDateAvailability(dates: string[]) {
  const state = await readState();
  const bookedDates = new Set(
    state.bookings
      .filter((booking) => !booking.deletedAt && booking.status === "Booked")
      .map((booking) => booking.date),
  );

  return dates.map((date) => ({
    date,
    isAvailable: !bookedDates.has(date),
  }));
}

export async function getLocalBookingById(bookingId: string, profile: LocalProfile | null) {
  const state = await readState();
  const booking = state.bookings.find((candidate) => candidate.id === bookingId);

  if (!booking || !profile) {
    return null;
  }

  if (profile.role !== "admin" && booking.requesterUserId !== profile.id) {
    return null;
  }

  return booking;
}

export async function getLocalProfiles(profile: LocalProfile | null) {
  if (profile?.role !== "admin") {
    return [];
  }

  const state = await readState();
  return state.profiles;
}

export async function createLocalBookingRequest({
  bookingDate,
  note,
  profile,
}: {
  bookingDate: string;
  note: string;
  profile: LocalProfile;
}) {
  let bookingId = "";

  await updateState((state) => {
    if (isDateBooked(state, bookingDate)) {
      throw new Error("Ese dia ya no esta disponible. Elige otra fecha.");
    }

    bookingId = `local-booking-${randomUUID()}`;
    state.bookings.push({
      date: bookingDate,
      id: bookingId,
      note: note || undefined,
      paymentStatus: "Unpaid",
      quotedAmount: state.space.pricing.amount,
      quotedCurrency: state.space.pricing.currency,
      quotedOfferLabel: state.space.pricing.label,
      requesterContact: profile.whatsappContact ?? profile.email,
      requesterName: profile.name,
      requesterUserId: profile.id,
      source: "renter_request",
      status: "Pending approval",
    });
  });

  return bookingId;
}

export async function createLocalRenterProfile({
  createdBy,
  email,
  name,
  whatsappContact,
}: {
  createdBy: string;
  email: string;
  name: string;
  whatsappContact: string;
}) {
  await updateState((state) => {
    const existingProfile = state.profiles.find((profile) => profile.email.toLowerCase() === email.toLowerCase());

    if (existingProfile) {
      existingProfile.name = name;
      existingProfile.role = "renter";
      existingProfile.whatsappContact = whatsappContact || null;
      return;
    }

    state.profiles.push({
      email,
      id: `local-renter-${randomUUID()}`,
      name,
      role: "renter",
      whatsappContact: whatsappContact || null,
    });
  });

  void createdBy;
}

export async function acceptLocalBookingRequest(bookingId: string) {
  await updateState((state) => {
    const booking = findBooking(state, bookingId);

    if (isDateBooked(state, booking.date, booking.id)) {
      throw new Error("Esta fecha ya esta reservada o bloqueada.");
    }

    booking.status = "Booked";

    state.bookings.forEach((candidate) => {
      if (
        candidate.id !== booking.id &&
        !candidate.deletedAt &&
        candidate.date === booking.date &&
        candidate.status === "Pending approval"
      ) {
        candidate.status = "Not approved";
      }
    });
  });
}

export async function rejectLocalBookingRequest(bookingId: string) {
  await updateState((state) => {
    findBooking(state, bookingId).status = "Not approved";
  });
}

export async function updateLocalPaymentStatus(bookingId: string, paymentStatus: string) {
  await updateState((state) => {
    findBooking(state, bookingId).paymentStatus = normalizePaymentStatus(paymentStatus);
  });
}

export async function deleteLocalBookingThatShouldNotCount(bookingId: string, deletionNote: string) {
  await updateState((state) => {
    const booking = findBooking(state, bookingId);

    if (booking.paymentStatus === "Paid") {
      throw new Error("Solo se puede borrar del conteo una reserva sin pago.");
    }

    if (booking.status !== "Booked") {
      throw new Error("Solo se puede borrar del conteo una reserva aprobada.");
    }

    booking.deletedAt = new Date().toISOString();
    booking.deletedReason = "should_not_count";
    booking.internalNotes = deletionNote || booking.internalNotes;
  });
}

export async function createLocalManualBooking({
  bookingDate,
  internalNotes,
  isBlock,
  paymentStatus,
  requesterContact,
  requesterName,
  requesterUserId,
}: {
  bookingDate: string;
  internalNotes: string;
  isBlock: boolean;
  paymentStatus: string;
  requesterContact: string;
  requesterName: string;
  requesterUserId?: string | null;
}) {
  await updateState((state) => {
    if (isDateBooked(state, bookingDate)) {
      throw new Error("Esta fecha ya esta reservada o bloqueada.");
    }

    const linkedProfile = requesterUserId
      ? state.profiles.find((profile) => profile.id === requesterUserId && profile.role === "renter")
      : null;
    const fallbackName = isBlock ? "Bloqueo interno" : "Reserva manual";

    state.bookings.push({
      date: bookingDate,
      id: `local-manual-${randomUUID()}`,
      internalNotes: internalNotes || undefined,
      paymentStatus: normalizePaymentStatus(paymentStatus),
      quotedAmount: state.space.pricing.amount,
      quotedCurrency: state.space.pricing.currency,
      quotedOfferLabel: isBlock ? "Bloqueo interno" : state.space.pricing.label,
      requesterContact: requesterContact || linkedProfile?.whatsappContact || linkedProfile?.email || "",
      requesterName: requesterName || linkedProfile?.name || fallbackName,
      requesterUserId: linkedProfile?.id ?? null,
      source: "internal_manual",
      status: "Booked",
    });
  });
}

export async function updateLocalSpaceSettings(input: {
  activePricingAmount: number;
  activePricingCurrency: Currency;
  activePricingLabel: string;
  description: string;
  includedAmenities: string;
  name: string;
  privateAddress: string;
  publicLocation: string;
  timezone: string;
  whatsappContactLabel: string;
  whatsappPhone: string;
  whatsappPrefilledMessage: string;
}) {
  await updateState((state) => {
    state.space = {
      description: input.description,
      id: state.space.id,
      includedAmenities: input.includedAmenities,
      name: input.name,
      pricing: {
        amount: input.activePricingAmount,
        currency: input.activePricingCurrency,
        label: input.activePricingLabel,
        type: "full_day",
      },
      privateAddress: input.privateAddress,
      publicLocation: input.publicLocation,
      timezone: input.timezone,
      whatsapp: {
        contactLabel: input.whatsappContactLabel,
        phone: input.whatsappPhone,
        prefilledMessage: input.whatsappPrefilledMessage,
      },
    };
  });
}

export async function updateLocalGuideSection({
  body,
  sectionId,
  sortOrder,
  title,
  visibility,
}: {
  body: string;
  sectionId: string;
  sortOrder: number;
  title: string;
  visibility: GuideVisibility;
}) {
  await updateState((state) => {
    const section = state.guideSections.find((candidate) => candidate.id === sectionId);

    if (!section) {
      throw new Error("No encontramos esa seccion de guia.");
    }

    section.content = body;
    section.order = sortOrder;
    section.title = title;
    section.visibility = visibility;
  });
}

export async function addLocalGuideSection({
  body,
  sortOrder,
  title,
  visibility,
}: {
  body: string;
  sortOrder: number;
  title: string;
  visibility: GuideVisibility;
}) {
  await updateState((state) => {
    state.guideSections.push({
      content: body,
      id: `local-guide-${randomUUID()}`,
      order: sortOrder || 99,
      title,
      visibility,
    });
  });
}
