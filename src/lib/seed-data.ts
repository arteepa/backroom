import type { Booking, GuideSection, Space } from "@/lib/domain";

export const paraleloSpace: Space = {
  id: "paralelo",
  name: "Paralelo",
  description:
    "Local pequeño en Quinta Díaz / Zona Norte, convertido en tiny office y estudio de podcast. Funciona como oficina privada, coworking para 2 personas, espacio de juntas, lounge y espacio para crear contenido.",
  includedAmenities:
    "Uso privado del espacio durante el día reservado, Wi-Fi, A.C., abanico, baño, sofá, escritorios, sillas flexibles, stands de micrófono, monturas para cámara y paneles LED.",
  publicLocation: "Colonia Quinta Diaz",
  privateAddress: "Yaqui 607C, Col. Quinta Díaz, 85110, Ciudad Obregón, Son.",
  timezone: "America/Hermosillo",
  pricing: {
    amount: 300,
    currency: "MXN",
    label: "Day Pass",
    type: "full_day",
  },
  whatsapp: {
    contactLabel: "Soporte Paralelo",
    phone: "526621140188",
    prefilledMessage: "Hola, quiero preguntar sobre Paralelo.",
  },
};

export const starterGuideSections: GuideSection[] = [
  {
    id: "arrival",
    title: "Antes de llegar",
    content:
      "Revisa que tu reserva esté aprobada. Para entrega de llaves o dudas especiales, contacta a Soporte Paralelo por WhatsApp.",
    order: 1,
    visibility: "approved_booking_only",
  },
  {
    id: "wifi",
    title: "Wi-Fi",
    content: "Red: TiemposMejores. Contraseña: vendrantiemposmejores.",
    order: 2,
    visibility: "approved_booking_only",
  },
  {
    id: "closing",
    title: "Al salir",
    content:
      "Apaga abanico y A.C., cierra cortina y candados, tira o llévate tu basura y asegúrate de que el espacio quede cerrado correctamente.",
    order: 3,
    visibility: "approved_booking_only",
  },
];

export const sampleBookings: Booking[] = [
  {
    id: "req-001",
    date: "2026-06-03",
    requesterContact: "WhatsApp: +52 662 000 0000",
    requesterName: "Ana López",
    note: "Quiero grabar una entrevista corta por la mañana.",
    paymentStatus: "Unpaid",
    quotedAmount: 300,
    quotedCurrency: "MXN",
    quotedOfferLabel: "Day Pass",
    status: "Pending approval",
  },
  {
    id: "req-002",
    date: "2026-06-06",
    requesterContact: "WhatsApp: +52 662 111 1111",
    requesterName: "Carlos Ruiz",
    paymentStatus: "Paid",
    quotedAmount: 300,
    quotedCurrency: "MXN",
    quotedOfferLabel: "Day Pass",
    status: "Booked",
  },
];
