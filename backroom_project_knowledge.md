# backroom — Project Knowledge Doc

## 1. Project Summary

backroom is a lightweight operating system for small physical spaces that are part venue, part community, and part infrastructure for people to gather, work, create, teach, record, host, and connect.

The first use case is managing the rental of a tiny office / podcast studio. The initial goal is to reduce the friction, cost, and time required to operate a small shared space.

This is especially focused on small towns, local scenes, and places where there is not a lot of money. In these contexts, valuable spaces often die because the cost, time, and knowledge required to maintain them is higher than what the audience/community can financially support.

The product should help small-space operators stay alive by making operations simpler, more automated, and easier to understand.

## 2. Core Idea

A simple back office for micro coworkings, studios, for-rent galleries, small event rooms, community cultural spaces, workshop spaces, and third places.

Software for spaces that are part venue, part community.

Infrastructure for other people to do their stuff in them.

## 3. Product Purpose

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

## 4. Target Users

### Primary user: small-space operator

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

### Secondary user: space renter / guest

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

## 5. First Use Case

The first real use case is managing the rental of my tiny office / podcast studio.

Initial assumptions:

- There is only one space at first.
- The operator is me.
- Payments can be tracked manually at first.
- Bookings require approval instead of instant confirmation.
- The booking flow should reduce back-and-forth messages.
- Users should be able to get all relevant usage instructions without needing direct explanation every time.
- WhatsApp is an important communication channel.

## 6. Product Principles

### Simplicity over completeness

The product should do fewer things very clearly before trying to become a full venue-management platform.

### Small operators first

Do not design for hotels, enterprise venues, big coworking chains, or complex event teams at the beginning.

### Reduce the operator's mental load

The product should prevent the operator from having to remember every detail, message, instruction, price, and booking status.

### Make self-service possible

Users should be able to request a booking, understand the space, and learn how to use it with minimal help.

### Support non-technical people

The interface should avoid jargon and explain what to do next.

### Built-in guidance

The product is not only software. It should also teach operators how to manage their space better through guides, templates, examples, checklists, and tutorials.

### Local-first context

The product should work for places where there is limited budget and where local community matters more than pure revenue optimization.

### Practical automation

Automation should remove repetitive work, not make the system feel rigid or complex.

## 7. MVP Scope

The MVP should focus on one small space and one main job:

Help people request the space, help the admin manage the request, and reduce repetitive explanation.

### MVP — For users / renters

#### Availability calendar

Users can see when the space is available, pending, or booked.

Important statuses:

- Available
- Pending
- Booked

Payment is tracked as a separate status and should not be mixed with availability.

#### Booking request flow

Users can request to book the space.

The request should collect the minimum useful information, such as:

- Name
- Contact info
- Date
- Time or day pass request
- Purpose of booking
- Number of people
- Notes or special needs

This should create a pending request for the admin.

#### Booking status visibility

Users should be able to understand the current state of their request.

Possible booking states:

- Requested / pending approval
- Accepted / booked
- Rejected
- Canceled

Payment status should be separate:

- Unpaid
- Paid
- Partially paid, later
- Refunded, later

#### Guide / info section

Users can access practical instructions about the space.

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

#### Contact section

Users can contact the operator for:

- Questions
- Suggestions
- Requests
- Feedback
- Problems during use
- Reporting something broken or missing

#### Pricing: day pass

The first pricing model is a day pass.

Keep pricing simple at first. Avoid complex hourly pricing, dynamic pricing, member tiers, packages, discounts, and add-ons until needed.

#### WhatsApp-ready confirmation

When a booking is accepted, the system should generate a confirmation message that can be copied and sent through WhatsApp.

The message should include:

- Booking date
- Time or day-pass details
- Price
- Payment status or payment instructions
- Basic usage instructions
- Link to full guide/info section
- Contact info

The first implementation can be copy/paste only. Automation through WhatsApp API is not needed for MVP.

### MVP — For admin / operator

#### Calendar manager

Admin can view and manage the booking calendar.

Admin should be able to:

- View all bookings
- See pending requests
- See booked dates
- Add internal bookings manually
- Edit bookings
- Cancel bookings
- Avoid double-booking

#### Accept / reject booking requests

Admin can review incoming booking requests and accept or reject them.

Accepting a request should mark the date/time as booked.

Rejecting a request should keep or return the slot to available.

#### Manually mark as paid

Admin can manually mark a booking as paid.

This allows the MVP to work before payment integrations exist.

Payment status should remain separate from booking status.

Example:

- Booking status: booked
- Payment status: unpaid

or

- Booking status: booked
- Payment status: paid

#### Guide / info editing

Admin can edit the guide/info content shown to users.

This should be simple and low-maintenance.

Possible sections:

- Before arriving
- During use
- Before leaving
- Rules
- Equipment
- Troubleshooting
- Contact

#### Contact admin perspective

Admin can see contact messages, suggestions, requests, feedback, and issue reports.

At MVP level, this can be simple:

- Contact form submissions
- Message list
- Status: unread / reviewed / resolved
- Optional internal notes

## 8. After MVP

These are important, but should come after the first useful version.

### Payments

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

### Space profile

Add support for a public profile page for the space.

This matters once the product can support more spaces, but the first version should start with only my own space.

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

### Photos / capacity / amenities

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

## 9. After MVP — Lightweight Ops Dashboard

This section comes from the broader research into venue and space-management tools, filtered for the project.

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
- Repeat booking templates
- Saved message templates
- Basic revenue overview
- Basic utilization overview

This should stay lightweight. The goal is not to compete with enterprise venue tools. The goal is to make small-space operations repeatable.

## 10. After MVP — Community / Membership Layer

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

## 11. Explicitly Out of Scope for MVP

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
- Accounting integrations
- Advanced analytics
- API / webhooks
- Enterprise permissions

## 12. Main User Flows

### User flow: request a booking

1. User opens the space page.
2. User checks availability.
3. User chooses a date or day pass.
4. User fills out booking request form.
5. System creates a pending request.
6. Admin reviews the request.
7. Admin accepts or rejects.
8. If accepted, admin sends WhatsApp-ready confirmation.
9. User receives instructions and payment info.
10. Admin marks payment manually when received.

### Admin flow: manage booking request

1. Admin opens dashboard.
2. Admin sees pending request.
3. Admin reviews details.
4. Admin checks calendar.
5. Admin accepts or rejects.
6. If accepted, booking becomes booked.
7. Admin copies WhatsApp confirmation.
8. Admin marks payment status manually when needed.
9. Admin can view booking in calendar.

### User flow: learn how to use the space

1. User opens guide/info section.
2. User reads relevant instructions.
3. User uses the space.
4. User follows closing instructions.
5. User contacts admin if needed.

### Admin flow: update guide/info

1. Admin opens guide editor.
2. Admin edits instructions.
3. Admin saves changes.
4. Updated guide is visible to users.

## 13. Possible Data Models

### Space

- id
- name
- description
- location
- timezone
- status
- pricing summary
- guide content
- contact info
- created at
- updated at

### Booking Request

- id
- space id
- requester name
- requester contact
- requested date
- requested start time
- requested end time
- booking type: day pass, later hourly/event/etc.
- purpose
- number of people
- notes
- booking status: pending, accepted, rejected, canceled
- payment status: unpaid, paid, partially paid, refunded
- price
- internal notes
- created at
- updated at

### Calendar Slot / Booking

- id
- space id
- booking request id, optional
- start time
- end time
- availability status: available, pending, booked, blocked
- title
- internal notes
- created at
- updated at

### Guide Section

- id
- space id
- title
- content
- order
- visibility
- created at
- updated at

### Contact Message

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

## 14. MVP Screens

### Public / user-facing

- Space home page
- Availability calendar
- Booking request form
- Booking request confirmation page
- Guide/info page
- Contact page

### Admin

- Admin dashboard
- Calendar manager
- Pending requests list
- Booking detail page
- Guide/info editor
- Contact messages page

## 15. Tone and UX Direction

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
- Request a day pass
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

## 16. Positioning Ideas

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

## 17. Competitive Inspiration

Existing software categories researched:

- Coworking / flex-space platforms
- Event venue-management platforms
- Community hall booking systems
- Workplace room-booking tools
- Recreation / public-facility platforms
- Cultural institution / museum rental systems

Most existing tools are either too simple and generic, or too complex and expensive.

The opportunity is in the middle:

A small-space operating system for people who need structure, but not enterprise complexity.

## 18. What Makes This Different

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

The product should combine:

- Booking management
- Simple admin tools
- User guidance
- Operator education
- Reusable templates
- Practical automation

## 19. Build Philosophy

This project is also a way to experiment with building software in general.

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

## 20. Suggested MVP Definition

The MVP is successful if:

- A user can check availability without messaging me first.
- A user can request the space without a manual conversation.
- I can approve or reject the request from an admin view.
- I can clearly see what is pending, booked, and paid/unpaid.
- I can send a clear WhatsApp confirmation without rewriting it every time.
- A user can learn how to use and close the space without me explaining manually.
- I can update guide/info content easily.
- Contact/feedback/issues have a clear place to go.

The MVP is not successful if it becomes a complex venue-management tool before solving the first actual rental workflow.
