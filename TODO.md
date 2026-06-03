# TODO

This file tracks actionable work for backroom.

## Now

- Ask the repaired renter to try `/login` again and confirm she receives the magic link.

## Done

- Deployed the clearer Spanish login error message to production at `https://backroom-os.vercel.app`.
- Repaired production auth for the first renter after a manually inserted `auth.users` row blocked magic links; restored the renter profile and relinked 10 bookings.
- Made `/` the signed-in renter dashboard home, kept `/me` as a compatibility redirect, and moved the public active space page to the derived slug route `/paralelo`.
- Added optional Telegram alerts for new renter-created booking requests.
- Added the renter dashboard focused on the renter's relationship with the active space, including pending approval requests, unpaid approved bookings, and user booking history.
- Added source badges for manual vs user-created bookings and allowed admin-created manual bookings to link to an existing renter profile.
- Created the live renter profile for the first renter and linked the 8 historical rentals to that renter.
- Added a local demo mode for full renter/admin UI testing without Supabase or magic links.
- Imported the 17 historical Paralelo rental records into the live Supabase booking history.
- Added a Supabase migration for the historical rental import with a rollback marker.
- Created the live Supabase organization/project for the first deploy.
- Applied the initial Supabase migration to the live project.
- Configured Supabase auth redirect URLs for `https://backroom-os.vercel.app`.
- Set Vercel production environment variables for Supabase and `BACKROOM_ADMIN_EMAIL`.
- Bootstrapped the configured first admin account.
- Redeployed production after live Supabase environment variables were configured.
- Smoke-tested the deployed public page, admin login redirect, and magic-link request path.
- Implemented Supabase-backed data access for spaces, guide sections, profiles, and bookings, with local seed fallback for unconfigured environments.
- Implemented magic-link sign-in page, auth callback route, session refresh proxy, and protected renter/admin routes.
- Implemented authenticated booking request creation and renter booking status pages with approval-gated guide content.
- Implemented admin dashboard with pending request review, accept/reject actions, payment status updates, and booking history.
- Implemented admin-created renter profiles with email, name, and WhatsApp/contact information.
- Implemented admin calendar/manual booking and internal block entry.
- Implemented admin cleanup for unpaid Booked records that did not happen or will not happen, including past, same-day, and future dates.
- Applied the live Supabase migration for soft-deleted booking records.
- Deployed the cleanup feature to Vercel production at `https://backroom-os.vercel.app`.
- Implemented editable space settings for pricing, public/private location, timezone, and WhatsApp content.
- Implemented editable guide sections with public summary vs approved-booking-only visibility.
- Deployed the first Vercel build at `https://backroom-os.vercel.app`.
- Initialized the Next.js + TypeScript app foundation.
- Added Tailwind CSS with design-system tokens from `specs/DESIGN_SYSTEM.md`.
- Built the first shared local Tailwind UI components before one-off screens.
- Added starter Spanish public, booking status, and admin screens using local seed data.
- Set up Supabase client isolation, environment configuration, initial schema/migration, and magic-link auth helpers.
- Added first-admin bootstrap from an environment-configured admin email.
- Seeded the first editable Paralelo space content in app seed data and the initial Supabase migration, including the $300 MXN full-day pass offer, pricing label/type, timezone, public/private location, and WhatsApp contact.
- Created `design-system-preview.html` as a single static visual review artifact for the design system direction.
- Defined the initial design system and UI kit direction in `specs/DESIGN_SYSTEM.md`, including typography, colors, spacing, buttons, inputs, cards, badges, forms, empty states, and success/error states.
- Chosen local Tailwind components only for the first UI kit approach.
- Chosen Spanish as the first app interface language; user-authored space/guide content should display as entered rather than being translated by the platform.
- Chosen foundation/data/auth as the first implementation slice.
- Chosen admin bootstrap from an environment-configured admin email.
- Chosen admin-created renter profiles with email, name, and WhatsApp/contact information.
- Chosen booking conflict handling: accepting one same-date request shows confirmation and marks competing pending requests as Not approved.
- Chosen space/settings as the home for editable pricing offer fields.
- Chosen guide visibility: only a short public summary before approval, with most guide content shown only after booking approval.
- Chosen full manual booking records with optional renter/contact and payment status for internal manual bookings.
- Chosen implementation stack: Next.js + TypeScript, Tailwind CSS, UI kit/design system, Supabase Postgres, and Supabase magic-link auth.
- Chosen deployment target: Vercel for the app, Supabase for database/auth.
- Documented portability constraints: keep core data in normal Postgres, isolate Supabase auth/client usage, avoid unnecessary Supabase-only or Vercel-specific services for MVP core data.
- Defined final UI status labels for booking, availability, and payment.
- Defined the first tiny office / podcast studio space details for Paralelo, including editable content, public/private location handling, timezone, and WhatsApp contact.
- Drafted the first Spanish guide/info content for Paralelo, including entry, A.C., Wi-Fi, closing, cleanup, rules, emergency contact, and included/not included content.
- Drafted the accepted-booking WhatsApp confirmation template as a short Spanish copy/paste message with manual payment follow-up and an approved booking/guide link.

## Next

- Design or specify the public/user-facing MVP screens:
  - Space home page
  - Availability calendar
  - Booking request form
  - Booking request confirmation page
  - Booking status page
  - Guide/info page
  - WhatsApp contact link/button
- Map the public/user-facing MVP screens to reusable design-system and UI-kit components.
- Design or specify the admin MVP screens:
  - Admin dashboard
  - Calendar manager
  - Pending requests list
  - Booking detail page
  - Booking history page/list
  - Guide/info editor
- Map the admin MVP screens to reusable design-system and UI-kit components.
- Implement or prototype the booking request flow.
- Implement or prototype magic-link access with admin-created user accounts.
- Implement the admin user creation flow for renter profiles with email, name, and WhatsApp/contact information.
- Implement or prototype the renter-facing booking status page.
- Implement or prototype the admin accept/reject flow.
- Implement same-date conflict handling for accept flow, including confirmation and automatic Not approved status for competing pending requests.
- Implement or prototype internal manual bookings.
- Implement or prototype manual paid/unpaid tracking.
- Implement or prototype booking history, including past rentals and not approved bookings.
- Implement or prototype the guide/info editing flow.
- Implement or prototype a direct WhatsApp contact link/button.
- When building admin approval, generate the accepted-booking WhatsApp confirmation from booking and space fields and expose Copy message plus optional Open WhatsApp actions.
- Create saved message templates for confirmations and common renter/admin communication.

## Later

- Add online checkout.
- Add payment links.
- Add card payments.
- Add bank transfer instructions.
- Add deposits.
- Add partial payments.
- Add refunds.
- Add receipts.
- Add payment reminders.
- Add automatic paid/unpaid status updates.
- Add photos, capacity, amenities, and accessibility notes.
- Add lightweight ops dashboard features.
- Add booking checklist templates.
- Add setup, closing, cleaning, and equipment checklists.
- Add staff or helper assignments.
- Add internal notes per booking.
- Add day-of-use run sheet.
- Add post-booking notes.
- Add issue reports and maintenance tasks.
- Add contact form submissions and an admin contact inbox if WhatsApp-only contact becomes insufficient.
- Add hourly or custom booking time granularity if full-day bookings become too limiting.
- Add post-MVP recurring weekday bookings: a renter can book the same weekday repeatedly through an end date, and once booked, those future dates show as blocked for everyone else even if payment happens later.
- Add basic revenue overview.
- Add basic utilization overview.
- Consider community or membership features only if the space actually needs them.

## Blocked / Needs Clarification

- Payment provider for later payment integrations is not specified.

