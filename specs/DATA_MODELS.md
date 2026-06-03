# Possible Data Models

This file captures possible data models for backroom.

These are early product/data-model ideas, not final implementation requirements.

## User Account

- id
- email
- name
- WhatsApp/contact info
- role: admin, renter/user
- access method: magic link
- created by admin user id
- created at
- updated at

Only the admin can create accounts or manually add user emails for MVP. Public self-signup is out of scope. For MVP, the admin should enter each renter/user's email, name, and WhatsApp/contact information so the booking request form can stay minimal.

## Space

- id
- name
- description
- included amenities / what is included
- public location text
- private/exact address
- exact address visibility rule, initially shown only after booking approval
- timezone
- status
- active pricing offer label, initially full-day pass
- active pricing offer type, initially full-day
- active pricing amount
- active pricing currency: MXN, USD, or BTC
- approval-gated guide content
- WhatsApp contact label
- WhatsApp phone number
- WhatsApp contact link
- WhatsApp prefilled message
- created at
- updated at

The MVP should have one active editable space record rather than hard-coded space constants. The first record is Paralelo, but the name, description, timezone, location text, private address, and WhatsApp contact details should remain editable because the name may change soon and more spaces may be added later.

Before a booking is approved, renter-facing screens should use the public location text. The private/exact address should be exposed only in approved booking contexts, such as confirmation or booking status details.

## Booking Request

- id
- space id
- requester user id
- requester name snapshot
- requester contact snapshot
- requested date
- requested start time, later if hourly bookings are added
- requested end time, later if hourly bookings are added
- booking/pricing offer type: full-day pass first, later hourly/event/package/etc.
- note
- booking status labels: Pending approval, Booked, Not approved, Canceled
- payment status labels: Unpaid, Paid
- later payment status labels: Partially paid, Refunded
- quoted price amount
- quoted price currency: MXN, USD, or BTC
- quoted pricing offer label/type
- internal notes
- status page token or public reference
- source: renter request, internal manual booking
- deleted at, nullable
- deleted by user id, nullable
- deleted reason, nullable; initially should_not_count
- deleted note, nullable
- created at
- updated at

For the admin cleanup flow in `specs/DELETE_PAST_BOOKINGS.md`, deleted bookings should use a soft-delete model. Normal booking, calendar, history, guide-access, and reporting queries should exclude records where deleted at is present.

## Calendar Slot / Booking

- id
- space id
- booking request id, optional
- start time
- end time
- admin-facing availability labels: Available, Pending request, Booked, Blocked
- renter-facing availability labels: Available, Pending approval for the renter's own request, Unavailable
- title
- internal notes
- source: renter request, internal manual booking
- created at
- updated at

## Guide Section

- id
- space id
- title
- content
- order
- visibility: public summary, approved booking only
- created at
- updated at

For MVP, the guide should show only a short public summary before approval. Most operational guide content should be visible only in approved booking contexts.

## Contact Message, Later

- id
- space id
- sender name
- sender contact
- type: question, request, feedback, issue, other
- message
- status: unread, reviewed, resolved
- internal notes
- created at
- updated at

Contact message collection is not part of the MVP. The first version should use a direct WhatsApp contact link/button instead.

## Currency Notes

For MVP, currency support can stay simple:

- MXN is the main currency.
- Admin may choose the current pricing offer currency from a small dropdown: MXN, USD, or BTC.
- The selected currency is stored with the space's editable active pricing offer.
- Each booking request stores the quoted amount, currency, and pricing offer label/type at the time of request or approval, so later price or pricing-model edits do not rewrite booking history.
- No exchange rates, automatic conversion, crypto wallet integration, or online checkout are required for MVP.

## Availability And Pending Request Notes

- Pending booking requests do not globally block availability for other users.
- A requester can see their own request as Pending approval.
- Admin can see all pending requests, including multiple pending requests for the same date.
- Booked dates and internal admin blocks make a date Unavailable to renters.
- Accepting a request should check for conflicts and prevent double-booking.

