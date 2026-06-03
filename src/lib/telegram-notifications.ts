import { getTelegramNotificationEnv } from "@/lib/env";
import type { Currency } from "@/lib/domain";
import { formatDisplayDate, formatMoney } from "@/lib/utils";

type BookingRequestNotificationInput = {
  adminUrl: string;
  bookingDate: string;
  bookingId: string;
  note?: string | null;
  quotedAmount: number;
  quotedCurrency: Currency;
  quotedOfferLabel: string;
  requesterContact?: string | null;
  requesterName: string;
  spaceName: string;
};

function buildBookingRequestMessage(input: BookingRequestNotificationInput) {
  const note = input.note?.trim();
  const requesterContact = input.requesterContact?.trim() || "Sin contacto guardado";

  return [
    "Nueva solicitud de reserva",
    "",
    `Espacio: ${input.spaceName}`,
    `Fecha: ${formatDisplayDate(input.bookingDate)}`,
    `Solicita: ${input.requesterName}`,
    `Contacto: ${requesterContact}`,
    `Precio cotizado: ${input.quotedOfferLabel} - ${formatMoney(input.quotedAmount, input.quotedCurrency)}`,
    note ? `Nota: ${note}` : "Nota: Sin nota",
    `Admin: ${input.adminUrl}`,
  ].join("\n");
}

export async function notifyTelegramBookingRequest(input: BookingRequestNotificationInput) {
  const telegramEnv = getTelegramNotificationEnv();

  if (!telegramEnv) {
    return;
  }

  try {
    const response = await fetch(`https://api.telegram.org/bot${telegramEnv.botToken}/sendMessage`, {
      body: JSON.stringify({
        chat_id: telegramEnv.chatId,
        disable_web_page_preview: true,
        text: buildBookingRequestMessage(input),
      }),
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    });

    if (!response.ok) {
      const responseText = await response.text();
      console.error(
        `Telegram booking notification failed for booking ${input.bookingId}: ${response.status} ${responseText}`,
      );
    }
  } catch (error) {
    console.error(`Telegram booking notification failed for booking ${input.bookingId}:`, error);
  }
}
