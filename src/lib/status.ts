import type { BookingStatus, PaymentStatus } from "@/lib/domain";

export type DbBookingStatus = "pending_approval" | "booked" | "not_approved" | "canceled";
export type DbPaymentStatus = "unpaid" | "paid";

export function toBookingStatus(status: DbBookingStatus): BookingStatus {
  const labels: Record<DbBookingStatus, BookingStatus> = {
    booked: "Booked",
    canceled: "Canceled",
    not_approved: "Not approved",
    pending_approval: "Pending approval",
  };

  return labels[status];
}

export function toPaymentStatus(status: DbPaymentStatus): PaymentStatus {
  return status === "paid" ? "Paid" : "Unpaid";
}

export function toDbPaymentStatus(status: string): DbPaymentStatus {
  return status === "paid" ? "paid" : "unpaid";
}
