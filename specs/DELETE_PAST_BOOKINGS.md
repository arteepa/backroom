# Delete Bookings That Did Not Happen

This spec defines a narrow admin cleanup flow for bookings that are recorded as booked, but did not happen or will not happen.

## Purpose

Booking history should help the operator understand what really happened in the space.

Most records should stay in history, including booked rentals, not approved requests, canceled bookings, and payment status. However, sometimes a booking record should not count as real space usage or remain on the calendar:

- A renter never used the space.
- A manual booking was entered by mistake.
- An internal block was used as a placeholder and should not count as a past booking.
- The admin needs to clean up a record that would otherwise make the history or revenue view misleading.
- A future or same-day booked record is known not to happen and should be removed from availability/history instead of kept as a real cancellation.

This feature lets the admin remove those records from normal admin views without changing the meaning of Canceled or Not approved.

## Definitions

### Booking Date

A booking may be past, same-day, or future, based on today's date in the space timezone.

For the MVP, bookings are full-day records. A booking for today is same-day until the next local day.

### Did Not Happen / Will Not Happen

"Did not happen" means the admin knows the space was not actually used for that booking record. For same-day or future records, it means the admin knows the booking will not happen and should not remain as a real booking record.

Examples:

- No-show
- Mistaken manual booking
- Mistaken approval
- Internal block that should not remain in history
- Duplicate record discovered after the date passed
- Future or same-day booking entered by mistake
- Future or same-day booking that should be removed instead of preserved as a cancellation

Canceled should still be used when the admin wants to preserve a normal cancellation record. This cleanup action is for records that should not count as real bookings or normal cancellations.

## User Story

As the admin, I want to delete an unpaid booked record that did not happen or will not happen, so my calendar, booking history, and payment/revenue view stay accurate.

## Scope

The MVP should support deleting booked records from the admin side only.

Allowed records:

- Booking status is Booked.
- Booking date may be past, same-day, or future.
- Payment status is Unpaid.
- Source may be renter request or internal manual booking/block.

Not allowed in MVP:

- Pending approval requests
- Not approved requests
- Canceled bookings
- Paid bookings
- Bulk deletion
- Renter-initiated deletion

If a paid booking did not happen, the admin should resolve the payment status first. Refund and partial payment handling remain out of scope for MVP.

## Admin UX

The delete action should appear in admin-only contexts where the admin reviews booked records:

- Booking history row or detail view
- Calendar/booking detail for a booked record

The action should be visually secondary/destructive and should not appear on renter-facing pages.

Suggested Spanish labels:

- Action: `Eliminar registro`
- Reason label: `Motivo`
- Default reason option: `No ocurrió / no va a ocurrir`
- Confirmation title: `¿Eliminar esta reserva del historial?`
- Confirmation body: `Usa esto solo si la reserva no ocurrió o ya sabes que no va a ocurrir. El registro dejará de aparecer en el historial normal y no contará como reserva ni pago.`
- Confirm button: `Eliminar registro`
- Cancel button: `Conservar registro`

The confirmation should show enough context to avoid deleting the wrong booking:

- Date
- Requester/contact snapshot
- Source, if useful
- Quoted offer and price
- Payment status

The admin may add an optional internal deletion note. This note is for admin/audit context only and should not be shown to renters.

## System Behavior

When the admin confirms deletion:

1. Verify the current user is an admin.
2. Re-read the booking from the database.
3. Verify the booking is Booked.
4. Verify the payment status is Unpaid.
5. Mark the booking as deleted from normal product views.
6. Revalidate affected admin, calendar, history, and renter booking status routes.

Deleted bookings should:

- Be hidden from normal admin history.
- Be hidden from normal calendar/history summaries.
- Be excluded from revenue or payment totals.
- No longer grant access to approval-gated guide content.
- Not block availability, including when the deleted record is same-day or future.
- Not delete the renter profile, space, guide content, or other records.
- Not send an automatic WhatsApp message or notification.

If a renter opens a status page for a deleted booking, the page should not expose private address or approval-gated guide details. It can show a simple message such as:

```text
Este registro de reserva ya no está disponible. Contacta al anfitrión si necesitas ayuda.
```

## Data Model

Prefer a soft-delete model instead of hard deletion so accidental cleanup can be audited later.

Add nullable fields to `bookings`:

- `deleted_at`
- `deleted_by_user_id`
- `deleted_reason`
- `deleted_note`

For MVP, `deleted_reason` can use a single value:

- `should_not_count`

Normal booking, availability, conflict-check, guide-access, and reporting queries should exclude records where `deleted_at` is not null.

If the database uses a uniqueness rule to prevent more than one Booked record per space/date, that rule should ignore deleted records so a future or same-day deleted booking can release the date for another booking.

Admin-only diagnostic or future audit views may include deleted records later, but that is not part of MVP.

## Acceptance Criteria

- Admin can delete an unpaid Booked record for a past, same-day, or future date when it did not happen or will not happen.
- Admin cannot delete a Paid booking through this cleanup action.
- Renters cannot delete bookings.
- Deleted records disappear from normal admin booking history and calendar/history summaries.
- Deleted future or same-day records no longer block availability.
- Deleted records do not count toward paid/unpaid totals.
- Deleted records no longer expose approved-booking guide content or private address.
- The deletion stores who deleted it, when, and why.
- The app keeps Canceled, Not approved, and Deleted conceptually separate.

## Out Of Scope

- Automated no-show detection
- Scheduled cleanup of old bookings
- Bulk delete
- Restore/undo UI
- Refunds, partial payments, or payment reconciliation
- Renter-facing delete requests
- Admin audit log screen

## Open Questions

- Should a future version allow restoring a mistakenly deleted booking?
- Should a future version allow paid bookings to be deleted with stronger confirmation and payment notes?
- Should deleted records appear in an admin-only audit export later?
