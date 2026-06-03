import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "available"
  | "pending"
  | "booked"
  | "notApproved"
  | "canceled"
  | "unavailable"
  | "blocked"
  | "manual"
  | "paid"
  | "unpaid"
  | "user";

const badgeClasses: Record<BadgeVariant, string> = {
  available: "bg-success-subtle text-success",
  pending: "bg-warning-subtle text-warning",
  booked: "bg-primary-subtle text-primary",
  notApproved: "bg-danger-subtle text-danger",
  canceled: "bg-surface-muted text-text-muted",
  unavailable: "bg-surface-muted text-text-muted",
  blocked: "bg-surface-muted text-text-muted",
  manual: "bg-accent/10 text-accent",
  paid: "bg-success-subtle text-success",
  unpaid: "bg-warning-subtle text-warning",
  user: "bg-primary-subtle text-primary",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant: BadgeVariant;
};

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold leading-4",
        badgeClasses[variant],
        className,
      )}
      {...props}
    />
  );
}

export function BookingStatusBadge({ status }: { status: "Pending approval" | "Booked" | "Not approved" | "Canceled" }) {
  const variantByStatus = {
    "Pending approval": "pending",
    Booked: "booked",
    "Not approved": "notApproved",
    Canceled: "canceled",
  } satisfies Record<typeof status, BadgeVariant>;

  return <Badge variant={variantByStatus[status]}>{status}</Badge>;
}

export function PaymentStatusBadge({ status }: { status: "Unpaid" | "Paid" }) {
  return <Badge variant={status === "Paid" ? "paid" : "unpaid"}>{status}</Badge>;
}

export function BookingSourceBadge({ source }: { source: "renter_request" | "internal_manual" }) {
  return (
    <Badge variant={source === "internal_manual" ? "manual" : "user"}>
      {source === "internal_manual" ? "Agregada manualmente" : "Creada por usuario"}
    </Badge>
  );
}

export function AvailabilityBadge({
  status,
}: {
  status: "Available" | "Pending approval" | "Unavailable" | "Pending request" | "Booked" | "Blocked";
}) {
  const variantByStatus = {
    Available: "available",
    "Pending approval": "pending",
    Unavailable: "unavailable",
    "Pending request": "pending",
    Booked: "booked",
    Blocked: "blocked",
  } satisfies Record<typeof status, BadgeVariant>;

  return <Badge variant={variantByStatus[status]}>{status}</Badge>;
}
