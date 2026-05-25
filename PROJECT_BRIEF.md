# Project Brief

## Name

- Project name: backroom

## What It Is

backroom is a lightweight operating system for small physical spaces that are part venue, part community, and part infrastructure for people to gather, work, create, teach, record, host, and connect.

It is a simple back office for micro coworkings, studios, for-rent galleries, small event rooms, community cultural spaces, workshop spaces, and third places.

## Who It Is For

The primary user is a small-space operator: someone who runs a small physical space, often with limited money, limited time, and little technical knowledge.

The secondary user is a space renter or guest: someone who wants to use the space for a specific purpose and needs to quickly understand availability, cost, rules, instructions, and contact paths.

## Current Goal

The first real use case is managing the rental of a tiny office / podcast studio.

The initial goal is to reduce the friction, cost, and time required to operate a small shared space.

The MVP should focus on one small space and one main job:

> Help people request the space, help the admin manage the request, and reduce repetitive explanation.

The first version should be a real coded app, even if simple and lightweight. Learning software development is an explicit goal of the project.

## Status

The project is in product definition / MVP planning.

The original source of project knowledge is `backroom_project_knowledge.md`. The reorganized project memory now lives across the root Markdown files and focused files in `specs/` and `research/`.

## Core Constraints

- Start with only one space.
- The operator is currently the project owner.
- The first booking/pricing offer is a $300 MXN full-day pass, with MXN as the main currency and USD/BTC optional.
- Price, currency, label, and pricing type should be kept easy to edit for later changes.
- Admin and renter/user access should use magic links, with only the admin able to create accounts or manually add user emails for MVP.
- Payments can be tracked manually at first.
- Bookings require approval instead of instant confirmation.
- Pending requests do not globally block availability for other users; the admin resolves conflicts by accepting one request and preventing double-booking.
- Booking granularity is full-day only for the first version.
- The booking flow should reduce back-and-forth messages.
- Users should be able to get all relevant usage instructions without direct explanation every time.
- WhatsApp is an important communication channel.
- User contact should happen through a direct WhatsApp link/button for MVP.
- The software should support non-technical people.
- The product should be useful in small towns, local scenes, and places where there is not a lot of money.
- UI should be built from a consistent design system and UI kit so the app avoids duplicated components and stays easier to maintain.

## Non-Goals For MVP

Avoid these at the beginning unless they become absolutely necessary:

- Multi-location support
- Hourly booking granularity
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

## Important References

- Original source document: `backroom_project_knowledge.md`
- MVP scope: `specs/MVP_SCOPE.md`
- User flows: `specs/USER_FLOWS.md`
- Data model ideas: `specs/DATA_MODELS.md`
- Screens: `specs/SCREENS.md`
- Design system: `specs/DESIGN_SYSTEM.md`
- Competitive inspiration: `research/COMPETITIVE_INSPIRATION.md`

