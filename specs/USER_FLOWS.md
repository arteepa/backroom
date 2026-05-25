# User Flows

This file captures the main user and admin flows for backroom.

## User Flow: Request A Booking

1. User accesses the app through a magic link after the admin has created their account or added their email.
2. User opens the space page.
3. User checks availability.
4. User chooses a date for the current full-day pass offer.
5. System uses the selected date plus the user's saved name and contact info.
6. User can add an optional note.
7. System creates a pending request.
8. User can open a status page for the request.
9. User can see their own request as pending, but pending requests do not globally block that date for other users.
10. Admin reviews the request.
11. Admin accepts or rejects.
12. User can see Pending approval, Booked, Not approved, or Canceled status.
13. If accepted, admin sends WhatsApp-ready confirmation.
14. User receives instructions and payment info.
15. Admin marks payment manually when received.

## Admin Flow: Manage Booking Request

1. Admin opens dashboard.
2. Admin sees pending request.
3. Admin reviews details.
4. Admin checks calendar.
5. Admin accepts or rejects.
6. If accepted, the system checks whether the date is already booked or blocked.
7. If there are competing pending requests for the same date, the accept flow should confirm whether those other requests will be marked Not approved.
8. If accepted, booking status becomes Booked.
9. Admin copies WhatsApp confirmation.
10. Admin marks payment status manually when needed.
11. Admin can view booking in calendar.
12. Admin can see the booking or rejection in history.

## Admin Flow: Add Internal Booking

1. Admin opens calendar manager.
2. Admin chooses a full-day date.
3. Admin adds an internal manual booking or block.
4. The date becomes unavailable to renters.
5. Admin can edit or cancel the internal booking later.

## Admin Flow: Review Booking History

1. Admin opens booking history.
2. Admin reviews past rentals, not approved bookings, and canceled bookings.
3. Admin checks payment status for past rentals.
4. Admin opens a booking detail page if more context is needed.

## User Flow: Learn How To Use The Space

1. User opens guide/info section.
2. User reads relevant instructions.
3. User uses the space.
4. User follows closing instructions.
5. User contacts admin through the WhatsApp link if needed.

## Admin Flow: Update Guide / Info

1. Admin opens guide editor.
2. Admin edits instructions.
3. Admin saves changes.
4. Updated guide is visible to users.

