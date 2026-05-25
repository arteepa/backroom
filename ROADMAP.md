# Roadmap

This roadmap preserves the future direction from the original project knowledge doc for backroom.

## Phase 1: MVP

The MVP should focus on one small space and one main job:

> Help people request the space, help the admin manage the request, and reduce repetitive explanation.

MVP capabilities:

- Users can see when the space is Available, when their own request is Pending approval, or when a date is Unavailable.
- Users can request to book the space through the first full-day pass offer.
- Users can understand the current state of their request through a status page.
- Users can access practical instructions about the space.
- Users can contact the operator through a WhatsApp link.
- The first pricing offer is an editable $300 MXN full-day pass, with MXN as the main currency and USD/BTC optional, without locking future pricing to day passes.
- The system can generate WhatsApp-ready confirmation text.
- Admin can view and manage the booking calendar.
- Admin can add internal manual bookings.
- Admin can accept or reject booking requests.
- Admin can manually mark a booking as paid.
- Admin can edit guide/info content shown to users.
- Admin can review past rentals, not approved bookings, and payment status history.

The MVP is successful if:

- A user can check availability without messaging the operator first.
- A user can request the space without a manual conversation.
- The admin can approve or reject the request from an admin view.
- The admin can clearly see what is pending approval, booked, blocked/unavailable, and paid/unpaid.
- The admin can send a clear WhatsApp confirmation without rewriting it every time.
- A user can learn how to use and close the space without manual explanation.
- The admin can update guide/info content easily.
- A user can contact the operator through a WhatsApp link.
- The admin can review past rentals, not approved bookings, and payment status.

The MVP is not successful if it becomes a complex venue-management tool before solving the first actual rental workflow.

## Phase 2: Payments

Payment integrations should be added after manual payment tracking works.

This is a learning goal as well as a product goal: implementing payments is a way to lose fear of payment systems.

Possible future payment features:

- Online checkout
- Payment links
- Card payments
- Bank transfer instructions
- Deposits
- Partial payments
- Refunds
- Receipts
- Payment reminders
- Automatic paid/unpaid status updates

## Phase 3: Space Profile

Add support for a public profile page for the space.

This matters once the product can support more spaces, but the first version should start with only the owner's space.

Possible profile fields:

- Name
- Description
- Location
- Photos
- Capacity
- Amenities
- Use cases
- Pricing
- Rules
- Contact
- Availability

## Phase 4: Photos, Capacity, And Amenities

These help renters understand the space better before booking.

Possible fields:

- Photos
- Max people
- Seating available
- Desk / table setup
- Podcast gear
- Wi-Fi
- AC
- Bathroom
- Parking
- Projector
- Audio gear
- Lighting
- Kitchen / coffee
- Accessibility notes

## Phase 5: Lightweight Ops Dashboard

This direction comes from broader research into venue and space-management tools, filtered for the project.

Goal: help small-space operators run bookings and events without needing a full professional venue platform.

Possible features:

- Upcoming bookings dashboard
- Booking checklist templates
- Setup checklist
- Closing checklist
- Cleaning checklist
- Equipment checklist
- Staff or helper assignments
- Internal notes per booking
- Client/contact info
- Payment reminders
- Day-of-use run sheet
- Post-booking notes
- Issue reports
- Maintenance tasks
- Recurring weekday bookings with an end date, where booked future dates block availability for everyone else even if payment is collected later
- Saved message templates
- Basic revenue overview
- Basic utilization overview

This should stay lightweight. The goal is not to compete with enterprise venue tools. The goal is to make small-space operations repeatable.

## Phase 6: Community / Membership Layer

This should come later if the space evolves from simple rental into a small community or third place.

Possible features:

- Member profiles
- Member directory
- Membership tiers
- Recurring memberships
- Day passes
- Guest passes
- Member-only bookings
- Member-only events
- Small events calendar
- Announcements
- Email announcements
- WhatsApp-ready announcements
- Usage credits
- Discounts for members
- Referral codes
- Community guidelines
- Onboarding flow for new members
- Check-in history

This should only be built if the space actually needs community/membership mechanics.

