import type { ReactNode } from "react";
import { BookingSourceBadge, BookingStatusBadge, PaymentStatusBadge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { NoteIcon } from "@/components/ui/icons";
import type { Booking } from "@/lib/domain";
import { cn, formatDisplayDate, formatMoney } from "@/lib/utils";

type BookingListItemProps = {
  actions?: ReactNode;
  booking: Booking;
  className?: string;
  detailLabel?: string;
  footer?: ReactNode;
  paymentStatusPlacement?: "badgeRow" | "price";
  requesterMeta?: ReactNode;
  showDetailLink?: boolean;
  showNote?: boolean;
  showBookedStatus?: boolean;
  showPaidStatus?: boolean;
  showPaymentStatus?: boolean;
  showPrice?: boolean;
  showRequester?: boolean;
  showSource?: boolean;
};

export function BookingListItem({
  actions,
  booking,
  className,
  detailLabel = "Ver detalle",
  footer,
  paymentStatusPlacement = "badgeRow",
  requesterMeta,
  showDetailLink = false,
  showNote = true,
  showBookedStatus = true,
  showPaidStatus = true,
  showPaymentStatus = true,
  showPrice = true,
  showRequester = false,
  showSource = false,
}: BookingListItemProps) {
  const stripeActions =
    actions ??
    (showDetailLink ? (
      <ButtonLink className="min-h-8 rounded-full px-3 text-xs" href={`/booking/${booking.id}`} size="sm" variant="secondary">
        {detailLabel}
      </ButtonLink>
    ) : null);
  const formattedDate = formatDisplayDate(booking.date, { includeYear: false });
  const price = formatMoney(booking.quotedAmount, booking.quotedCurrency);
  const noteIndicator =
    showNote && booking.note ? (
      <span className="inline-flex shrink-0 text-text-muted" title={booking.note}>
        <NoteIcon className="size-3.5" />
        <span className="sr-only">Tiene nota</span>
      </span>
    ) : null;
  const shouldShowPaymentStatus = showPaymentStatus && (showPaidStatus || booking.paymentStatus !== "Paid");
  const paymentStatusBadge = shouldShowPaymentStatus ? <PaymentStatusBadge status={booking.paymentStatus} /> : null;
  const badgeRowItems = [
    showSource ? <BookingSourceBadge source={booking.source} key="source" /> : null,
    showBookedStatus || booking.status !== "Booked" ? <BookingStatusBadge status={booking.status} key="status" /> : null,
    paymentStatusPlacement === "badgeRow" ? paymentStatusBadge : null,
  ].filter(Boolean);
  const metadata = [
    showRequester ? booking.requesterContact : null,
    requesterMeta,
    showRequester ? booking.quotedOfferLabel : null,
    showRequester && showPrice ? price : null,
  ].filter(Boolean);

  return (
    <article className={cn("min-h-16 rounded-2xl border border-border bg-surface p-2.5", className)}>
      {badgeRowItems.length > 0 ? <div className="flex gap-1.5 overflow-x-auto pb-px">{badgeRowItems}</div> : null}

      <div className={cn("flex items-center justify-between gap-2", badgeRowItems.length > 0 ? "mt-2" : null)}>
        <strong className="flex min-w-0 items-center gap-1 text-md leading-5 text-text sm:text-base">
          {showRequester ? (
            <>
              <span className="min-w-0 truncate">{booking.requesterName}</span>
              <span className="shrink-0">·</span>
              <span className="min-w-0 truncate">{formattedDate}</span>
              {noteIndicator}
            </>
          ) : (
            <>
              <span className="min-w-0 truncate">{formattedDate}</span>
              {noteIndicator}
            </>
          )}
        </strong>
        {stripeActions ? (
          <div className="flex shrink-0 items-center gap-1.5">{stripeActions}</div>
        ) : showPrice ? (
          <span className="flex shrink-0 items-center gap-1.5">
            {paymentStatusPlacement === "price" ? paymentStatusBadge : null}
            <span className="text-sm font-black tabular-nums text-text">{price}</span>
          </span>
        ) : null}
      </div>

      {metadata.length > 0 ? (
        <div className="mt-1 flex gap-2 overflow-hidden text-xs leading-5 text-text-muted">
          {metadata.map((item) => (
            <span className="min-w-0 truncate" key={String(item)}>
              {item}
            </span>
          ))}
        </div>
      ) : null}

      {footer ? <div className="mt-3">{footer}</div> : null}
    </article>
  );
}
