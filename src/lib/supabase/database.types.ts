export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      bookings: {
        Row: {
          booking_date: string;
          created_at: string;
          deleted_at: string | null;
          deleted_by_user_id: string | null;
          deleted_note: string | null;
          deleted_reason: "should_not_count" | null;
          id: string;
          internal_notes: string | null;
          note: string | null;
          payment_status: "unpaid" | "paid";
          quoted_amount: number;
          quoted_currency: "MXN" | "USD" | "BTC";
          quoted_offer_label: string;
          quoted_offer_type: "full_day";
          requester_contact_snapshot: string | null;
          requester_name_snapshot: string;
          requester_user_id: string | null;
          source: "renter_request" | "internal_manual";
          space_id: string;
          status: "pending_approval" | "booked" | "not_approved" | "canceled";
          status_page_token: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["bookings"]["Row"]> &
          Pick<
            Database["public"]["Tables"]["bookings"]["Row"],
            | "booking_date"
            | "quoted_amount"
            | "quoted_currency"
            | "quoted_offer_label"
            | "quoted_offer_type"
            | "requester_name_snapshot"
            | "space_id"
          >;
        Update: Partial<Database["public"]["Tables"]["bookings"]["Row"]>;
        Relationships: [];
      };
      guide_sections: {
        Row: {
          body: string;
          created_at: string;
          id: string;
          sort_order: number;
          space_id: string;
          title: string;
          updated_at: string;
          visibility: "public_summary" | "approved_booking_only";
        };
        Insert: Partial<Database["public"]["Tables"]["guide_sections"]["Row"]> &
          Pick<Database["public"]["Tables"]["guide_sections"]["Row"], "body" | "space_id" | "title">;
        Update: Partial<Database["public"]["Tables"]["guide_sections"]["Row"]>;
        Relationships: [];
      };
      profiles: {
        Row: {
          created_at: string;
          created_by: string | null;
          email: string;
          id: string;
          name: string;
          role: "admin" | "renter";
          updated_at: string;
          whatsapp_contact: string | null;
        };
        Insert: Partial<Database["public"]["Tables"]["profiles"]["Row"]> &
          Pick<Database["public"]["Tables"]["profiles"]["Row"], "email" | "id" | "name">;
        Update: Partial<Database["public"]["Tables"]["profiles"]["Row"]>;
        Relationships: [];
      };
      spaces: {
        Row: {
          active_pricing_amount: number;
          active_pricing_currency: "MXN" | "USD" | "BTC";
          active_pricing_label: string;
          active_pricing_type: "full_day";
          created_at: string;
          description: string;
          id: string;
          included_amenities: string;
          name: string;
          private_address: string;
          public_location: string;
          status: "active" | "archived";
          timezone: string;
          updated_at: string;
          whatsapp_contact_label: string;
          whatsapp_contact_link: string;
          whatsapp_phone: string;
          whatsapp_prefilled_message: string;
        };
        Insert: Partial<Database["public"]["Tables"]["spaces"]["Row"]> &
          Pick<Database["public"]["Tables"]["spaces"]["Row"], "description" | "name" | "private_address" | "public_location">;
        Update: Partial<Database["public"]["Tables"]["spaces"]["Row"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      accept_booking_request: {
        Args: {
          target_booking_id: string;
        };
        Returns: undefined;
      };
      is_booking_date_available: {
        Args: {
          target_booking_date: string;
          target_space_id: string;
        };
        Returns: boolean;
      };
      delete_booking_that_should_not_count: {
        Args: {
          deletion_note?: string | null;
          target_booking_id: string;
        };
        Returns: undefined;
      };
    };
    Enums: {
      booking_source: "renter_request" | "internal_manual";
      booking_status: "pending_approval" | "booked" | "not_approved" | "canceled";
      currency_code: "MXN" | "USD" | "BTC";
      guide_visibility: "public_summary" | "approved_booking_only";
      payment_status: "unpaid" | "paid";
      pricing_type: "full_day";
      space_status: "active" | "archived";
      user_role: "admin" | "renter";
    };
    CompositeTypes: Record<string, never>;
  };
};
