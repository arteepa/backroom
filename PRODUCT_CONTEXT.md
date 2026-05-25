# Product Context

This file captures deeper context for backroom.

## Problem

Small local spaces can be valuable but fragile.

In small towns, local scenes, and places where there is not a lot of money, useful spaces often die because the cost, time, and knowledge required to maintain them is higher than what the audience or community can financially support.

The product should help small-space operators stay alive by making operations simpler, more automated, and easier to understand.

## Product Purpose

The product exists to help people operate useful local spaces with less overhead.

It should reduce:

- Admin work
- Repetitive communication
- Booking friction
- Confusion for guests/users
- Manual calendar coordination
- Time spent explaining how the space works
- Knowledge needed to operate a small venue or third place
- Cost of maintaining and managing a space

It should increase:

- Space utilization
- Clarity
- Trust
- Self-service
- Repeatable operations
- Community access
- Operator confidence
- Financial sustainability of small spaces

## Audience And Users

### Primary User: Small-Space Operator

Someone who runs a small physical space, often with limited money, limited time, and little technical knowledge.

Examples:

- Tiny office operator
- Podcast studio owner
- Micro coworking host
- Small event-room manager
- Workshop-space owner
- Local gallery operator
- Community cultural-space organizer
- Independent third-place operator
- Museum or cultural-space programmer
- Bar/lounge owner who hosts creative events
- Studio owner renting by day/hour

They may not be tech savvy. The software should feel practical, guided, and forgiving.

### Secondary User: Space Renter / Guest

Someone who wants to use the space for a specific purpose.

Examples:

- Podcast host
- Remote worker
- Workshop facilitator
- Small team
- Creative professional
- Local organizer
- DJ / musician / artist
- Photographer / videographer
- Community member hosting a small gathering

They need to quickly understand:

- What the space is
- When it is available
- How much it costs
- What is included
- How to request it
- How to use it correctly
- How to leave it properly
- Who to contact if something happens

## Value Proposition

backroom is software for spaces that are part venue, part community.

It is infrastructure for other people to do their stuff in them.

It should combine:

- Booking management
- Simple admin tools
- User guidance
- Operator education
- Reusable templates
- Practical automation

## Product Principles

### Simplicity Over Completeness

The product should do fewer things very clearly before trying to become a full venue-management platform.

### Small Operators First

Do not design for hotels, enterprise venues, big coworking chains, or complex event teams at the beginning.

### Reduce The Operator's Mental Load

The product should prevent the operator from having to remember every detail, message, instruction, price, and booking status.

### Make Self-Service Possible

Users should be able to request a booking, understand the space, and learn how to use it with minimal help.

### Support Non-Technical People

The interface should avoid jargon and explain what to do next.

### Design System First

UI work should begin from a shared design system and UI kit. Reuse existing components, patterns, spacing, typography, states, and interaction conventions before adding new interface pieces.

New components are allowed when the product needs them, but they should follow the established design line in `specs/DESIGN_SYSTEM.md` and become part of the system when reusable. The goal is consistency, less duplicated UI work, and the ability for one design-system component update to improve the whole app.

### Built-In Guidance

The product is not only software. It should also teach operators how to manage their space better through guides, templates, examples, checklists, and tutorials.

### Local-First Context

The product should work for places where there is limited budget and where local community matters more than pure revenue optimization.

### Practical Automation

Automation should remove repetitive work, not make the system feel rigid or complex.

## Brand, Tone, And UX Direction

The product should feel:

- Simple
- Practical
- Friendly
- Local
- Trustworthy
- Low-pressure
- Clear
- Human
- Not corporate
- Not bloated
- Not overly technical

Avoid language that feels like enterprise SaaS unless needed.

Good language:

- Book the space
- Request the space
- Pending approval
- Mark as paid
- Send confirmation
- How to use the space
- Before you leave
- Need help?
- Contact the host

Avoid or minimize:

- Resource optimization
- Utilization engine
- Venue monetization suite
- Enterprise-grade facility management
- Customer lifecycle pipeline
- Omnichannel engagement

## Positioning Ideas

Possible positioning lines:

- A simple back office for small spaces.
- Software for spaces that are part venue, part community.
- Infrastructure for people to do their stuff.
- Less admin for the spaces that bring people together.
- Run your small space without living in spreadsheets and DMs.
- Bookings, guides, and simple operations for independent spaces.
- A lightweight OS for micro coworkings, studios, galleries, event rooms, and third places.
- Keep small spaces alive with less admin.
- A calmer way to manage bookings, access, and instructions for your space.

## What Makes This Different

This product is not only for maximizing revenue.

It is for keeping useful local spaces alive.

It should support spaces where:

- Money is limited
- Community matters
- The operator has other work
- The audience may be small
- The space has cultural or social value
- Admin work can kill the project
- People need guidance, not just software

## Build Philosophy

This project is also a way to experiment with building software in general.

The first version should be a real coded app, even if it stays simple and lightweight. Learning software development is an explicit goal of this project, not only running or validating a business.

Learning goals:

- Build a real product from a real need
- Practice product thinking
- Practice front-end implementation
- Practice data modeling
- Practice admin/user flows
- Practice calendar logic
- Practice payment implementation later
- Learn how to reduce complexity
- Learn how to make software for non-technical users
- Explore software for venues, spaces, and third places

The product should be built in a way that allows iteration. Start with the actual tiny office / podcast studio. Solve the real problem first. Generalize later.

## Known Constraints

- The first use case is one tiny office / podcast studio.
- The first app interface language is Spanish.
- Space and guide content should display whatever language the user/admin inputs rather than being translated by the platform.
- Admin and renter/user access should use magic links.
- Only the admin can create accounts or manually add user emails for MVP.
- The product should start with a simple approval-based booking flow.
- Pending requests do not globally block availability for other users; the admin resolves conflicts by accepting one request and preventing double-booking.
- The first version should use full-day booking granularity only.
- Payment status should remain separate from booking status.
- Final booking status labels are Pending approval, Booked, Not approved, and Canceled.
- Renter-facing availability labels are Available, Pending approval for the renter's own request, and Unavailable.
- Admin-facing availability labels are Available, Pending request, Booked, and Blocked.
- MVP payment status labels are Unpaid and Paid, with Partially paid and Refunded reserved for later.
- WhatsApp matters, but automated WhatsApp API messaging is not needed for MVP.
- User contact should happen through a direct WhatsApp link/button for MVP.
- Keep pricing simple at first.
- The first pricing offer is a $300 MXN full-day pass, with MXN as the main currency and USD/BTC optional. Pricing should not be modeled as day-pass-only. The price, currency, label, and pricing type should remain easy to edit.
- The system should support local, low-budget, non-enterprise contexts.

## Open Questions

- Which payment provider, if any, should be used after manual payment tracking?

