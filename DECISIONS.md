# Decisions

This file records project decisions for backroom.

When a new decision is made, add it using this format:

```markdown
## YYYY-MM-DD — Decision title

Decision:
Reason:
Implications:
Source/notes:
```

## Unknown date — Start with one tiny office / podcast studio

Decision: The first real use case is managing the rental of one tiny office / podcast studio.

Reason: The project should start from an actual real need and solve the first rental workflow before generalizing.

Implications: Multi-space and multi-location concepts should not drive the MVP. Product decisions should be tested against this first use case.

Source/notes: Original knowledge doc sections 1, 5, and 19.

## 2026-05-24 — Use Paralelo as the first editable MVP space

Decision: The first MVP space is Paralelo, a tiny office / podcast studio in Colonia Quinta Diaz, using America/Hermosillo as its timezone and Soporte Paralelo as its WhatsApp contact. The exact address should stay private until a booking is approved.

Reason: The MVP needs concrete space content to design and implement the first booking workflow, but the space name may change soon and the product may support more spaces later.

Implications: Space name, description, public location, private address, timezone, and WhatsApp contact details should be stored as editable space content rather than hard-coded UI text. Public/user-facing screens before approval should show only the general location; approved booking contexts can reveal the exact address.

Source/notes: User-provided space content and clarification on 2026-05-24.

## Unknown date — Optimize for small-space operators first

Decision: The product should be designed for small-space operators with limited money, limited time, and little technical knowledge.

Reason: These operators are the primary users and are most exposed to the operational burden the product is meant to reduce.

Implications: Avoid enterprise venue assumptions, heavy workflows, jargon, and complexity. The product should feel practical, guided, and forgiving.

Source/notes: Original knowledge doc sections 4, 6, 15, and 18.

## Unknown date — Keep MVP focused on booking requests and repetitive explanation

Decision: The MVP should focus on helping people request the space, helping the admin manage the request, and reducing repetitive explanation.

Reason: This is the core job needed for the first useful version.

Implications: Booking request flow, admin approval, calendar visibility, guide/info content, and WhatsApp-ready confirmation are central MVP features.

Source/notes: Original knowledge doc section 7.

## Unknown date — Use approval-based bookings for MVP

Decision: Bookings require approval instead of instant confirmation at first.

Reason: Manual review is simpler and safer for the first use case.

Implications: Booking requests should create a pending request for the admin. Accepting a request marks the date as booked for the full-day pass. Rejecting a request keeps or returns the date to available.

Source/notes: Original knowledge doc sections 5 and 7.

## 2026-05-24 — Keep pending request visibility private to requester and admin

Decision: Pending requests do not globally block a date. The requester can see their own request as Pending approval in their availability/status view, and the admin can see all pending requests, but other users should not see another renter's pending request as blocking availability.

Reason: The admin should be able to receive multiple requests for the same date and choose which one to accept.

Implications: Renter-facing availability should be blocked only by booked dates or admin-created blocks. Multiple pending requests may exist for the same full-day date.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Resolve same-date booking conflicts on acceptance

Decision: When the admin accepts one request for a date, the system must prevent double-booking. Competing pending requests for the same date should either be marked Not approved with admin confirmation during acceptance, or fail to accept later because the date is already taken.

Reason: Pending requests are allowed to overlap, but Booked dates must remain exclusive.

Implications: The accept action needs a conflict check. If there are competing pending requests, the admin UI should make the consequence clear before accepting one request and marking the others Not approved.

Source/notes: User clarification on 2026-05-24.

## Unknown date — Keep booking status separate from payment status

Decision: Payment status should be separate from booking status and should not be mixed with availability.

Reason: A booking can be booked but unpaid, paid, partially paid later, or refunded later.

Implications: Data models and UI should represent booking status, availability status, and payment status distinctly.

Source/notes: Original knowledge doc sections 7 and 13.

## 2026-05-24 — Use final status labels for booking, availability, and payment

Decision: Booking status labels are Pending approval, Booked, Not approved, and Canceled. Renter-facing availability labels are Available, Pending approval for the renter's own request, and Unavailable. Admin-facing availability labels are Available, Pending request, Booked, and Blocked. MVP payment status labels are Unpaid and Paid, with Partially paid and Refunded reserved for later.

Reason: The language should be clear for non-technical users, keep booking, availability, and payment concepts separate, and avoid exposing another renter's pending request as public availability.

Implications: User-facing UI should use Booked as the visible state after admin acceptance, while admin actions can still say Accept request and Reject request. Public/renter availability can use Unavailable instead of exposing whether a date is booked or blocked. Payment status remains separate from booking and availability status. Internal blocks or no-charge records should not require a visible payment status in the MVP.

Source/notes: User approval on 2026-05-24.

## Unknown date — Track payments manually before integrations

Decision: The admin can manually mark a booking as paid for MVP.

Reason: This allows the MVP to work before payment integrations exist.

Implications: Online checkout, payment links, card payments, deposits, refunds, receipts, payment reminders, and automatic status updates belong after MVP.

Source/notes: Original knowledge doc sections 5, 7, and 8.

## Unknown date — Use day-pass pricing first, without hard-coding it

Decision: The first pricing model is a day pass, but pricing should remain flexible and should not be modeled as day-pass-only.

Reason: Pricing should stay simple at first.

Implications: Avoid implementing complex hourly pricing, dynamic pricing, member tiers, packages, discounts, and add-ons until needed. Data/content models should still leave room for later pricing types such as hourly rates, packages, recurring passes, discounts, or other offers.

Source/notes: Original knowledge doc section 7; user clarification on 2026-05-24.

## 2026-05-24 — Start with a $300 MXN full-day pass

Decision: The first version should use a $300 MXN full-day pass, and the price, currency, pricing label, and pricing type should remain easy to edit.

Reason: Pricing needs to be simple for the first tiny office / podcast studio workflow, but it may change later.

Implications: The MVP should avoid hourly pricing and complex pricing logic. The app/content should not bury the initial day-pass offer in hard-to-change implementation details or assume all future pricing will be a day pass.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Use MXN as the main currency with optional USD and BTC

Decision: The MVP's main currency is MXN. USD and BTC may be supported as optional currencies for the active pricing offer.

Reason: The first offer is priced in MXN, while optional USD and BTC support may be useful without adding payment integration complexity.

Implications: The app should store a currency with the editable active pricing offer and snapshot the quoted amount/currency on each booking request. MXN should be treated as the default/main currency. Exchange rates, automatic conversion, crypto wallet integration, and online checkout remain out of scope for MVP.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Use full-day booking granularity for MVP

Decision: The first version should support full-day bookings only.

Reason: Full-day booking keeps the initial calendar, request form, pricing, and admin review flow simpler.

Implications: Hourly bookings and custom time ranges are out of scope for MVP, but the product should not make them impossible to add later.

Source/notes: User clarification on 2026-05-24.

## Unknown date — Generate WhatsApp-ready confirmations before WhatsApp automation

Decision: When a booking is accepted, the system should generate a confirmation message that can be copied and sent through WhatsApp.

Reason: WhatsApp is an important communication channel, but API automation is not needed for MVP.

Implications: The first implementation can be copy/paste only. Automated WhatsApp API messaging is explicitly out of scope for MVP.

Source/notes: Original knowledge doc sections 5, 7, and 11.

## 2026-05-24 — Use a short Spanish accepted-booking WhatsApp template

Decision: The accepted-booking WhatsApp confirmation should be a short Spanish message with the booking date, quoted offer and price, lightweight payment follow-up text, private address, approved booking/guide link, and WhatsApp contact label. The payment line should say: "Pago pendiente. Te pasamos instrucciones por WhatsApp."

Reason: The admin needs a clear reusable message without rewriting it every time, but the WhatsApp message should not duplicate the full guide or imply automated payment handling.

Implications: The confirmation should be generated after approval from booking and editable space data. The exact address can be included because the booking is approved. Detailed instructions such as key handoff, Wi-Fi, A.C. notes, closing, cleanup, and rules should remain in the approved booking status / guide page. Payment status remains separate from booking status.

Source/notes: User selected short-with-link message detail and manual payment follow-up on 2026-05-24.

## 2026-05-24 — Use direct WhatsApp contact instead of a contact inbox for MVP

Decision: The MVP should use a contact link/button that opens a WhatsApp conversation directly.

Reason: WhatsApp is already the important communication channel, and a contact form plus admin inbox adds extra product and implementation surface before it is necessary.

Implications: Contact forms, stored contact messages, and an admin contact inbox are out of scope for MVP. Contact and issue reporting can happen through WhatsApp at first.

Source/notes: User clarification on 2026-05-24.

## 2026-06-02 — Use Telegram for first booking request alerts

Decision: New renter-created booking requests should send an optional Telegram alert to the operator when Telegram bot credentials are configured.

Reason: Telegram gives the operator a real phone notification with a lighter setup than WhatsApp Business API automation, which remains deferred for the MVP.

Implications: Booking creation must keep working when Telegram is not configured or delivery fails. WhatsApp stays available as a direct contact channel, not as automated API messaging.

Source/notes: User selected Telegram as the notification channel on 2026-06-02.

## Unknown date — Provide editable guide/info content

Decision: Users should have access to practical instructions about the space, and the admin should be able to edit that content.

Reason: Users should be able to learn how to use and close the space without direct explanation every time.

Implications: MVP should include a guide/info page for users and a simple guide/info editor for admins.

Source/notes: Original knowledge doc sections 5, 7, and 12.

## 2026-05-24 — Use Spanish guide content with approval-gated access details

Decision: The first guide/info content for Paralelo should be written in Spanish. General guide content can be visible before approval, while sensitive operational details such as exact entry instructions, Wi-Fi, key handoff, and closing instructions should be shown immediately after a booking is approved.

Reason: The first users for Paralelo need practical Spanish instructions, but exact access details should remain private until the admin approves a booking.

Implications: Guide content should support visibility by section. The initial guide should include the $300 MXN day pass, key handoff through WhatsApp, Wi-Fi from the current Paralelo PDF, A.C. noise notes, included furniture and studio mounts/lights, light cleanup expectations, no-smoking house rules, closing steps, and Soporte Paralelo as the emergency/help contact.

Source/notes: User clarification and `Visita al Paralelo.pdf` on 2026-05-24.

## 2026-05-24 — Build a real coded app for the first version

Decision: The first version should be a real coded app, even if simple and lightweight.

Reason: One goal of this project is learning software development, not only validating or operating a business.

Implications: The MVP should favor implementable, small software slices over no-code or documentation-only prototypes. Technical decisions should still stay simple and beginner-friendly where possible.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Use magic-link access with admin-created users

Decision: Admin and renter/user access should use magic links. Only the admin can create accounts or manually add user emails. Public self-signup is not part of the MVP.

Reason: Magic links reduce password complexity, while admin-created accounts keep access controlled for the first real space.

Implications: The auth model should support email-based identities, admin-created users, and no open registration flow. Authenticated user profile data should provide the requester's name and contact information.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Keep the booking request form minimal

Decision: The booking request form should use the authenticated user's name and contact information automatically, use the date selected from the calendar automatically, and ask the renter only for an optional note field.

Reason: The first booking flow should reduce friction and avoid collecting information that is not needed yet.

Implications: Purpose, number of people, and special-needs fields are out of scope for the first form unless they become necessary later. User profiles need enough contact information for the admin to follow up.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Include renter-facing booking status pages

Decision: Renters need a status page for their booking request.

Reason: Renters should be able to understand whether a request is Pending approval, Booked, Not approved, Canceled, and paid/unpaid without needing a manual conversation.

Implications: The MVP should include a renter-facing status page or equivalent URL/view for each booking request.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Include internal manual bookings

Decision: Admins need to add internal manual bookings or blocks in the MVP.

Reason: The operator needs to reserve unavailable days outside of renter-submitted requests and avoid double-booking.

Implications: The calendar manager should support manual full-day bookings/blocks that affect renter-visible availability.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Include booking history with not approved bookings and payment status

Decision: The admin should have a history of past rentals and booking requests, including Not approved bookings and payment status.

Reason: The operator needs to review what happened, not only what is upcoming or currently booked.

Implications: Admin history views should include booked rentals, Not approved bookings, canceled bookings, requester details, and payment status.

Source/notes: User clarification on 2026-05-24.

## 2026-05-25 — Allow admin cleanup for bookings that did not happen

Decision: Admins should be able to delete unpaid Booked records that did not actually happen or will not happen, including past, same-day, and future bookings, using a narrow admin-only cleanup flow documented in `specs/DELETE_PAST_BOOKINGS.md`.

Reason: Booking history, availability, and payment/revenue views should reflect what is real. A booked record that was a no-show, mistaken manual entry, mistaken approval, placeholder block, duplicate, or known future/same-day non-use can make the calendar or history misleading.

Implications: Normal history remains preserved by default. Canceled, Not approved, and Deleted should stay conceptually separate. The cleanup action should not apply to paid records for MVP and should use soft deletion fields so the app can hide the record from normal views without losing basic audit context. Deleted future or same-day records should no longer block availability.

Source/notes: User request on 2026-05-25; detailed spec in `specs/DELETE_PAST_BOOKINGS.md`.

## 2026-05-24 — Defer recurring weekday bookings until after MVP

Decision: Recurring weekday bookings are a post-MVP backlog feature. A renter should eventually be able to book the same weekday repeatedly through an end date.

Reason: Repeat renters may need predictable future access, but the MVP should stay focused on simple full-day single-date booking requests.

Implications: When a recurring weekday booking is booked, all future dates in the series should show as blocked for everyone else even if payment is collected later. Booking status and payment status remain separate.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Use a design system and UI kit for interface work

Decision: UI work should use a shared design system and UI kit as the default starting point.

Reason: A consistent component system reduces duplicated UI work, keeps the app visually coherent, and makes future changes easier because updating a shared component can update the whole app.

Implications: Before creating a new component, check whether an existing design-system or UI-kit component can be reused or extended. New components can be created when needed, but they should follow the established design direction and be added back to the reusable system when appropriate.

Source/notes: User request on 2026-05-24.

## 2026-05-24 — Use a warm, calm, local design direction

Decision: The initial visual direction should be warm, calm, practical, and local: readable system typography, warm neutral surfaces, deep green primary actions, restrained terracotta/amber accents, clear form patterns, quiet cards, and explicit status badges for booking, availability, and payment states.

Reason: backroom is for small-space operators and renters who need clarity, trust, and low-friction guidance, not a heavy enterprise venue dashboard or decorative marketing interface.

Implications: The first coded app should implement shared Tailwind-friendly tokens and reusable components before building one-off screens. Public screens can be spacious and reassuring, while admin screens can be denser but should use the same component system. Status UI must use labels as well as color and keep booking status, availability status, and payment status visibly separate.

Source/notes: User request to tackle the open design-direction item on 2026-05-24; initial spec in `specs/DESIGN_SYSTEM.md`.

## 2026-05-24 — Build the UI kit with local Tailwind components

Decision: The MVP should use local Tailwind components only for the initial UI kit.

Reason: The first version should stay easy to learn, customize, and keep aligned with the project-specific design direction without taking on a third-party component abstraction before it is needed.

Implications: Implement shared local components for buttons, inputs, cards, badges, status displays, price/date display, WhatsApp actions, and form patterns. If accessibility-heavy primitives such as dialogs, popovers, menus, or advanced selects become necessary later, the decision to add a primitive library can be revisited.

Source/notes: User selected local Tailwind only on 2026-05-24.

## 2026-05-24 — Use Spanish as the first app interface language

Decision: The first MVP app interface should be Spanish. The broader app/platform may support other interface languages later, but space and guide content should not be translated by the platform. Space and guide content should display whatever language the user/admin inputs.

Reason: The first real space and initial users need Spanish-first product language, while translating user-authored space content would add unnecessary product and implementation complexity.

Implications: Initial UI labels, status copy, form text, empty states, and admin/renter guidance should be written in Spanish. Data models should store user-authored content as entered rather than modeling translated versions of each space or guide field.

Source/notes: User clarification on 2026-05-24.

## 2026-05-24 — Use Next.js, Vercel, and Supabase for the first app

Decision: Build the first coded version as a Next.js + TypeScript app, deployed on Vercel, with Supabase for Postgres and magic-link authentication. Use Tailwind CSS and a UI kit/design-system approach for the interface.

Reason: This stack keeps the MVP practical and lightweight while providing the main pieces the product needs: a real coded app, simple deployment, relational booking data, magic-link access, admin-created users, and a path to future payment/status/history features.

Implications: Keep the implementation portable where reasonable. Use Supabase primarily for Postgres and magic-link auth at first, avoid unnecessary dependence on Supabase-only extras such as Storage, Edge Functions, or Realtime unless the MVP truly needs them, and avoid Vercel-specific services such as Vercel KV, Blob, or Edge Config for core product data. Isolate Supabase client/auth calls behind small local modules so the app can migrate later to another Postgres host or deployment platform with less friction.

Source/notes: User decision on 2026-05-24 after comparing Vercel/Fly.io and Supabase alternatives.

## 2026-05-26 — Use backroom-os.vercel.app as the canonical production URL

Decision: All deploys, smoke tests, auth redirect configuration, and production references should use `https://backroom-os.vercel.app` as the single production domain.

Reason: The project should have one stable production URL so deploy checks, Supabase auth redirects, and agent or operator workflows do not drift across alternate Vercel project URLs.

Implications: Treat `https://backroom-os.vercel.app` as the only production deploy target in project memory, README, and agent instructions. Do not reference or suggest other Vercel deployment URLs unless the user explicitly changes this decision.

Source/notes: User clarification on 2026-05-26.

## 2026-06-02 — Keep the Vercel alias on the canonical production URL

Decision: After any Vercel production deploy, verify that `https://backroom-os.vercel.app` points to the newest production deployment. If the Vercel CLI shows generated project/deployment URLs such as `backroom-peach.vercel.app`, `backroomos-*.vercel.app`, or `backroomos-pablos-projects-*.vercel.app`, treat them only as internal Vercel deployment identifiers, not as product URLs.

Reason: The Vercel project can report generated URLs as its latest production URL, and the canonical alias can lag behind a new deployment unless it is checked or reassigned. That caused agents to inspect or deploy against non-canonical URLs even though project memory already named `https://backroom-os.vercel.app` as production.

Implications: Deploy workflows should build/test, push or deploy, then inspect/smoke-test `https://backroom-os.vercel.app` specifically. If the alias is stale, point it at the latest ready production deployment before reporting success. Do not consider a deploy complete because a generated Vercel URL is ready.

Source/notes: User correction on 2026-06-02 after a deploy was created under generated Vercel URLs while the canonical URL still pointed at an older deployment.

## 2026-06-03 — Create renter auth users only through Supabase Auth

Decision: Renter accounts must be created through Supabase Auth (`auth.admin.createUser` or the `/admin/users` flow), not by inserting rows directly into `auth.users`.

Reason: A production renter was created with raw SQL during a historical booking import. The row existed in `public.profiles` and looked valid in SQL, but Supabase Auth could not see it (`instance_id` was null), so magic links failed with `Signups not allowed for otp`.

Implications: Use `/admin/users` for new renters. If an auth row was created manually, repair it with `scripts/repair-renter-auth.sh` instead of patching SQL by hand. Keep magic-link login restricted with `shouldCreateUser: false`.

Source/notes: First production renter login failure on 2026-06-03.

## 2026-05-25 — Add local demo mode for full UI testing

Decision: Add a local-only demo mode enabled with `BACKROOM_LOCAL_MODE=1` so the app can run renter and admin flows without Supabase, Inbucket, or magic links.

Reason: Full local UI testing was too slow because authenticated flows required Supabase setup and email-link handling. A local persona switcher and JSON-backed store make UI iteration faster while preserving the deployed Supabase path.

Implications: Production remains Supabase + magic-link based unless a separate product decision changes it. Local demo state is stored outside git in `.backroom-local/state.json`, seeded from app data, and should mirror the important booking rules used by the real data layer.

Source/notes: User selected the local demo mode path on 2026-05-25.

## 2026-05-24 — Seed the first admin from configuration

Decision: The first admin account should be bootstrapped from an environment-configured admin email during setup.

Reason: This avoids a temporary setup screen and keeps the first admin creation repeatable for local and deployed environments.

Implications: The MVP setup should include an admin email environment variable and a seed/bootstrap path that grants that email the admin role after magic-link authentication or during initial data setup. Public self-signup remains out of scope.

Source/notes: User selected seeded admin email from environment variable on 2026-05-24.

## 2026-05-24 — Admin-created renters include email, name, and WhatsApp/contact info

Decision: For MVP, the admin creates renter/user access by entering email, name, and WhatsApp/contact information.

Reason: The booking form should stay minimal by using the authenticated user's saved name and contact information automatically.

Implications: User profile records should include name and contact/WhatsApp fields. The booking request form can show these as prefilled renter details and only ask for an optional note.

Source/notes: User selected admin-entered email, name, and WhatsApp/contact info on 2026-05-24.

## 2026-05-24 — Accepting a request can reject same-date competing requests

Decision: When accepting one booking request for a date with competing pending requests, the admin flow should show a confirmation and then automatically mark competing same-date pending requests as Not approved.

Reason: This keeps the calendar exclusive after acceptance and prevents ambiguous pending requests from lingering for a date that is already booked.

Implications: The accept action needs a conflict check, a clear confirmation step, and a transaction or equivalent guard that books the accepted request while marking competing pending requests Not approved. The UI should explain the consequence before the admin confirms.

Source/notes: User selected automatic Not approved conflict handling with confirmation on 2026-05-24.

## 2026-05-24 — Put pricing edits in space settings

Decision: The active pricing offer editor should live in the space/settings area for the MVP.

Reason: Price, currency, label, and pricing type are properties of the active space offer rather than guide content or a dashboard shortcut.

Implications: The MVP should include editable space settings for the $300 MXN full-day pass offer, including amount, currency, label, and pricing type. Booking requests should snapshot the quoted offer values so later pricing edits do not rewrite history.

Source/notes: User selected space/settings screen for pricing edits on 2026-05-24.

## 2026-05-24 — Store included amenities on the space

Decision: The public "Qué incluye" content belongs to the editable space model instead of the guide section model.

Reason: Included amenities describe the space itself and should appear with public space details, while guide sections should focus on operational instructions.

Implications: Space records include editable included-amenities text. The public page can show that content from the space record, and the guide can stay focused on approved-booking operational details unless a separate public guide summary is added later.

Source/notes: User request on 2026-05-24 to move "Qué incluye" from the public guide to the space model.

## 2026-05-24 — Keep most guide content approval-gated

Decision: The guide should show only a short public summary before approval. Most guide content should be visible only in approved booking contexts.

Reason: The guide contains operational details that should stay private until a booking is approved.

Implications: Guide sections need visibility support. Public screens can show a brief summary, while approved booking/status views can reveal detailed access, Wi-Fi, key handoff, closing, cleanup, rules, and troubleshooting content.

Source/notes: User selected short public summary with most guide content approved-booking only on 2026-05-24.

## 2026-05-24 — Manual bookings can include renter/contact and payment status

Decision: Internal manual bookings should support full manual booking records with optional renter/contact information and payment status.

Reason: The operator may need to record bookings that happen outside the renter-submitted request flow while still preserving history and paid/unpaid tracking.

Implications: The admin calendar manager should let the admin create either a normal manually-entered booking or an unavailable/internal block. Manual bookings can include requester/contact snapshots, booking status, payment status, and internal notes.

Source/notes: User selected full manual booking with optional renter/contact and payment status on 2026-05-24.

## 2026-06-02 — Keep manual booking source distinct from linked users

Decision: A booking manually added by an admin stays marked as `internal_manual` even when it is linked to an existing renter profile.

Reason: The admin needs to distinguish bookings entered after an outside-platform conversation from bookings actually submitted by a renter through the platform.

Implications: Manual booking forms can store `requester_user_id` for renter visibility/history, but source badges and future reporting should still treat those records as admin-entered manual bookings.

Source/notes: User request on 2026-06-02.

## 2026-06-02 — Superseded: use `/me` for the renter dashboard

Decision: The renter dashboard should live at `/me` instead of `/bookings`. This was superseded later on 2026-06-02 by making `/` the renter dashboard home.

Reason: The page represents the renter's relationship with the one active MVP space, not only a booking list.

Implications: Historical context only. Current renter-facing navigation and cache revalidation should use `/`, while `/me` can redirect to `/` for compatibility.

Source/notes: User request on 2026-06-02.

## 2026-06-02 — Use `/` for the renter dashboard and a slug route for the space page

Decision: The signed-in renter dashboard should be the home page at `/`. If a visitor is not logged in, they should see the login flow for `/`. The public page for the active space should live at a root-level space slug route, currently `/paralelo`, with `/me` redirecting to `/` for compatibility.

Reason: The renter dashboard is now the primary home experience, while the public space information needs its own shareable URL.

Implications: Renter-facing navigation and dashboard cache revalidation should point to `/`. Public space links and public guide/settings cache revalidation should point to the active space slug path. Until the data model has a stored slug field, the app derives the slug from the active space name instead of exposing the UUID-backed space id.

Source/notes: User request on 2026-06-02.

## 2026-05-24 — Start implementation with foundation, data, and auth

Decision: The first implementation slice should be the foundation: Next.js app setup, design tokens and shared local components, Supabase schema, and magic-link auth.

Reason: The booking and admin flows depend on reliable data models, roles, auth, and reusable UI components.

Implications: Begin the build with app scaffolding, Tailwind tokens, the local component kit, Supabase client isolation, initial migrations/schema, auth helpers, admin bootstrap, and seeded first-space content before implementing full renter/admin workflows.

Source/notes: User selected foundation/data/auth as the first build slice on 2026-05-24.

## Unknown date — Defer community and membership features

Decision: Community and membership features should come later only if the space evolves from simple rental into a small community or third place.

Reason: These mechanics may not be necessary for the first rental workflow.

Implications: Member profiles, directories, tiers, recurring memberships, member-only bookings/events, announcements, credits, discounts, and onboarding should not be part of MVP unless the space actually needs them.

Source/notes: Original knowledge doc section 10.

## 2026-05-24 — Use flat list sections on mobile instead of cards

Decision: On mobile, renter-facing summary content should use divider-separated list rows with a left media slot and right text block. Bordered cards remain the desktop pattern from the `lg` breakpoint upward.

Reason: A flat list layout scans better on small screens and matches the intended public-space detail pattern without stacked card chrome.

Implications: Shared components include `SectionList`, `SectionListItem`, `ListRow`, and `ContentSection`. The base `Card` component drops border, radius, and shadow below `lg`. Public pages such as the home screen should compose list rows on mobile and keep card grids on desktop where appropriate.

Source/notes: User design direction on 2026-05-24.

