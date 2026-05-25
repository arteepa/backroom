# MVP Scope

This file captures MVP scope for backroom.

## MVP Focus

The MVP should focus on one small space and one main job:

> Help people request the space, help the admin manage the request, and reduce repetitive explanation.

The first real use case is managing the rental of a tiny office / podcast studio.

Initial assumptions:

- There is only one space at first.
- The operator is the project owner.
- The first version should be a real coded app, even if simple and lightweight.
- Learning software development is an explicit goal of the first version, not just business operation.
- Payments can be tracked manually at first.
- Bookings require approval instead of instant confirmation.
- Bookings are full-day only for the first version.
- Admin and renter/user access should use magic links.
- Only the admin can create accounts or manually add user emails.
- The booking flow should reduce back-and-forth messages.
- Users should be able to get all relevant usage instructions without needing direct explanation every time.
- WhatsApp is an important communication channel.
- User contact should happen through a WhatsApp link/button that opens a conversation directly.
- UI should use the shared design system and UI kit direction in `specs/DESIGN_SYSTEM.md` so public and admin screens stay consistent and avoid duplicated components.
- The first app interface language is Spanish.
- Space and guide content should display in whatever language the user/admin enters, without platform-provided translations for MVP.

## Initial MVP Space

The first MVP space is the only active space at launch, but its content should remain editable because the name and details may change, and more spaces may be added later.

- Name: Paralelo
- Description: Local pequeño en Quinta Díaz / Zona Norte, convertido en tiny office y estudio de podcast. Funciona como oficina privada, coworking para 2 personas, espacio de juntas, lounge y espacio para crear contenido. Tiene baño, sofá de 2 plazas, 2 escritorios con sillas de oficina y 2 sillas flexibles.
- Public/general location: Colonia Quinta Diaz
- Private/exact address: Yaqui 607C, Col. Quinta Díaz, 85110, Ciudad Obregón, Son.
- Timezone: America/Hermosillo
- WhatsApp contact label: Soporte Paralelo
- WhatsApp link target: https://wa.me/526621140188
- WhatsApp prefilled message: Hola, quiero preguntar sobre Paralelo.

Before a booking is approved, user-facing screens should show only the public/general location. The private/exact address should be shown only in approved booking contexts, such as the booking status page or confirmation details.

## MVP: For Users / Renters

### Availability Calendar

Users can see when the space is available or booked.

Pending requests do not globally block a date. A requester can see their own request as Pending approval in their availability/status view, and the admin can see all pending requests. Other users should not see another renter's pending request as blocking availability.

Renter-facing availability labels:

- Available
- Pending approval, only for the renter's own request
- Unavailable

Admin-facing availability labels:

- Available
- Pending request
- Booked
- Blocked

Payment is tracked as a separate status and should not be mixed with availability.

### Booking Request Flow

Users can request to book the space.

The request should collect the minimum useful information:

- Name, automatically from the authenticated user's profile
- Contact info, automatically from the authenticated user's profile
- Date, automatically from the calendar selection
- Requested booking/pricing offer, starting with the active full-day pass offer
- Optional note

This should create a pending request for the admin.

Hourly booking is not part of the first version. The app should be shaped so this can change later if the space needs it.

### Booking Status Visibility

Users should be able to understand the current state of their request.

Each booking request should have a renter-facing status page.

Booking status labels:

- Pending approval
- Booked
- Not approved
- Canceled

Payment status labels should be separate:

- Unpaid
- Paid

Later payment status labels:

- Partially paid
- Refunded

### Guide / Info Section

Users can access practical instructions about the space.

The initial Spanish guide draft for Paralelo lives in `specs/GUIDE_CONTENT.md`.

Before approval, users should see only a short public guide summary. Most operational guide content should be shown only in approved booking contexts, such as the approved booking status page.

Examples:

- How to enter
- How to use the AC
- How to close the space
- How to leave the space
- What is included
- What is not allowed
- Wi-Fi info
- Cleanup expectations
- Emergency contact
- House rules

### Contact Section

Users can contact the operator through a WhatsApp link/button that opens a conversation directly.

This should cover:

- Questions
- Suggestions
- Requests
- Feedback
- Problems during use
- Reporting something broken or missing

The MVP should not include a contact form, contact-message collection, or admin contact inbox.

### Pricing: Day Pass First, Flexible Later

The first pricing model is a full-day pass, but the product should not be locked into a day-pass-only pricing model.

The initial full-day pass price is **$300 MXN**.

The price amount, currency, pricing label, and pricing type should be easy to edit in the app/content because they may change.

Implementation and data modeling should keep pricing flexible enough to support later offers such as hourly rates, packages, recurring passes, discounts, or other pricing types without rewriting booking history.

For MVP, MXN is the main currency. Allowed currency values for the active pricing offer are:

- MXN
- USD
- BTC

Keep pricing simple at first. Avoid implementing complex hourly pricing, dynamic pricing, member tiers, packages, discounts, and add-ons until needed.

Currency support should only mean storing and displaying the selected currency for the current price and booking quote. Exchange rates, automatic conversion, crypto wallet integration, and online checkout are out of scope for MVP.

### WhatsApp-Ready Confirmation

When a booking is accepted, the system should generate a confirmation message that can be copied and sent through WhatsApp.

The MVP confirmation should be short, Spanish-first for Paralelo, and copy/paste-ready. It should include:

- Booking date
- Current booking/pricing offer details
- Price with currency
- Lightweight payment follow-up text
- Exact/private address, because the booking has been approved
- Link to the approved booking status / guide section
- Contact info

The message should point to the approved booking or guide page instead of repeating all usage instructions in WhatsApp. Details such as key handoff, Wi-Fi, A.C. notes, use of the space, closing steps, cleanup, and house rules should live in the approved guide/status context.

Initial template:

```text
Hola, {requesterName}. Tu reserva para {spaceName} quedó aprobada para el {bookingDate}.

Detalle:
{offerLabel}: {price} {currency}
Pago pendiente. Te pasamos instrucciones por WhatsApp.

Dirección:
{privateAddress}

Antes de llegar, revisa la guía de tu reserva:
{approvedBookingUrl}

Ahí viene cómo coordinar llaves, Wi-Fi, uso del espacio y cómo cerrar al salir. Cualquier duda o problema durante tu visita, escríbenos por WhatsApp a {contactLabel}.
```

Template fields should come from stored booking and space data:

- `{requesterName}` from the requester profile or booking snapshot
- `{spaceName}` from editable space content
- `{bookingDate}` from the accepted full-day booking date in the space timezone
- `{offerLabel}`, `{price}`, and `{currency}` from the booking's quoted pricing snapshot
- `{privateAddress}` from approval-gated space content
- `{approvedBookingUrl}` from the approved booking status / guide page
- `{contactLabel}` from editable WhatsApp contact content

The first implementation can be copy/paste only. Automation through WhatsApp API is not needed for MVP.

## MVP: For Admin / Operator

### Calendar Manager

Admin can view and manage the booking calendar.

Admin should be able to:

- View all bookings
- See pending requests
- See booked dates
- Add internal bookings manually
- Edit bookings
- Cancel bookings
- Avoid double-booking

### Accept / Reject Booking Requests

Admin can review incoming booking requests and accept or reject them.

Accepting a request should mark the date as booked.

Rejecting a request should keep or return the slot to available.

Multiple pending requests may exist for the same date because pending requests do not block availability for other users.

When accepting one request for a date with competing pending requests, the system should prevent double-booking. The accept flow should confirm that competing same-date pending requests will be marked Not approved, then apply that status change when the admin confirms.

### Manually Mark As Paid

Admin can manually mark a booking as paid.

This allows the MVP to work before payment integrations exist.

Payment status should remain separate from booking status.

Example:

- Booking status: booked
- Payment status: unpaid

or

- Booking status: booked
- Payment status: paid

### Guide / Info Editing

Admin can edit the guide/info content shown to users.

This should be simple and low-maintenance.

For MVP, the guide should support a short public summary and approval-gated operational content.

Possible sections:

- Before arriving
- During use
- Before leaving
- Rules
- Equipment
- Troubleshooting
- Contact

### Booking History

Admin can see a history of past rentals and booking requests.

The history should include:

- Past booked rentals
- Not approved bookings
- Canceled bookings
- Payment status
- Booking details and requester info

## Explicitly Out Of Scope For MVP

Avoid these at the beginning unless they become absolutely necessary:

- Multi-location support
- Complex hourly pricing
- Dynamic pricing
- Coupons / promo codes
- Full CRM
- Sales pipeline
- Proposal builder
- Contract builder
- E-signatures
- Floorplan editor
- Seating charts
- Catering menus
- Banquet Event Orders / BEOs
- Ticketing
- Public marketplace of spaces
- Mobile apps
- White-label apps
- Door access integrations
- Smart lock integrations
- Automated WhatsApp API messaging
- Contact form submissions
- Admin contact inbox
- Accounting integrations
- Advanced analytics
- API / webhooks
- Enterprise permissions
- Hourly booking granularity

## Suggested MVP Definition

The MVP is successful if:

- A user can check availability without messaging the operator first.
- A user can request the space without a manual conversation.
- The admin can approve or reject the request from an admin view.
- The admin can clearly see what is pending approval, booked, unavailable/blocked, and paid/unpaid.
- The admin can send a clear WhatsApp confirmation without rewriting it every time.
- A user can learn how to use and close the space without manual explanation.
- The admin can update guide/info content easily.
- A user can contact the operator through a WhatsApp link.
- The admin can add internal manual bookings.
- The admin can review past rentals, not approved bookings, and payment status.

The MVP is not successful if it becomes a complex venue-management tool before solving the first actual rental workflow.

