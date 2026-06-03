export type Currency = "MXN" | "USD" | "BTC";
export type PricingType = "full_day";
export type UserRole = "admin" | "renter";
export type BookingStatus = "Pending approval" | "Booked" | "Not approved" | "Canceled";
export type PaymentStatus = "Unpaid" | "Paid";
export type BookingSource = "renter_request" | "internal_manual";
export type RenterAvailabilityStatus = "Available" | "Pending approval" | "Unavailable";
export type AdminAvailabilityStatus = "Available" | "Pending request" | "Booked" | "Blocked";
export type GuideVisibility = "public_summary" | "approved_booking_only";

export type Space = {
  id: string;
  name: string;
  description: string;
  includedAmenities: string;
  publicLocation: string;
  privateAddress: string;
  timezone: string;
  pricing: {
    amount: number;
    currency: Currency;
    label: string;
    type: PricingType;
  };
  whatsapp: {
    contactLabel: string;
    phone: string;
    prefilledMessage: string;
  };
};

export type GuideSection = {
  id: string;
  title: string;
  content: string;
  order: number;
  visibility: GuideVisibility;
};

export type Booking = {
  id: string;
  date: string;
  deletedAt?: string;
  deletedReason?: "should_not_count";
  requesterContact: string;
  requesterName: string;
  requesterUserId?: string | null;
  note?: string;
  paymentStatus: PaymentStatus;
  quotedAmount: number;
  quotedCurrency: Currency;
  quotedOfferLabel: string;
  source: BookingSource;
  status: BookingStatus;
};
