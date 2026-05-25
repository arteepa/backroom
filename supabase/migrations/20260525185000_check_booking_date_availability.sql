create or replace function public.is_booking_date_available(
  target_space_id uuid,
  target_booking_date date
)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select not exists (
    select 1
    from public.bookings
    where bookings.space_id = target_space_id
      and bookings.booking_date = target_booking_date
      and bookings.status = 'booked'
  );
$$;

revoke all on function public.is_booking_date_available(uuid, date) from public;
grant execute on function public.is_booking_date_available(uuid, date) to authenticated;

drop policy "renters create own pending requests" on public.bookings;

create policy "renters create own pending requests"
  on public.bookings for insert
  to authenticated
  with check (
    requester_user_id = auth.uid()
    and status = 'pending_approval'
    and source = 'renter_request'
    and public.is_booking_date_available(space_id, booking_date)
  );
