alter table public.bookings
  add column deleted_at timestamptz,
  add column deleted_by_user_id uuid references public.profiles(id),
  add column deleted_reason text,
  add column deleted_note text,
  add constraint bookings_deleted_reason_check
    check (deleted_reason is null or deleted_reason = 'should_not_count');

drop index if exists bookings_one_booked_date_per_space;

create unique index bookings_one_booked_date_per_space
  on public.bookings (space_id, booking_date)
  where status = 'booked' and deleted_at is null;

create index bookings_not_deleted_idx
  on public.bookings (space_id, booking_date)
  where deleted_at is null;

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
      and bookings.deleted_at is null
  );
$$;

revoke all on function public.is_booking_date_available(uuid, date) from public;
grant execute on function public.is_booking_date_available(uuid, date) to authenticated;

create or replace function public.accept_booking_request(target_booking_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target_booking public.bookings%rowtype;
begin
  if not public.is_admin() then
    raise exception 'Only admins can accept booking requests.';
  end if;

  select *
  into target_booking
  from public.bookings
  where id = target_booking_id
  for update;

  if not found then
    raise exception 'Booking request not found.';
  end if;

  if target_booking.deleted_at is not null then
    raise exception 'Deleted booking records cannot be accepted.';
  end if;

  if exists (
    select 1
    from public.bookings
    where space_id = target_booking.space_id
      and booking_date = target_booking.booking_date
      and status = 'booked'
      and deleted_at is null
      and id <> target_booking.id
  ) then
    raise exception 'This date is already booked or blocked.';
  end if;

  update public.bookings
  set status = 'booked'
  where id = target_booking.id;

  update public.bookings
  set status = 'not_approved'
  where space_id = target_booking.space_id
    and booking_date = target_booking.booking_date
    and status = 'pending_approval'
    and deleted_at is null
    and id <> target_booking.id;
end;
$$;

create or replace function public.delete_booking_that_should_not_count(
  target_booking_id uuid,
  deletion_note text default null
)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  target_booking public.bookings%rowtype;
begin
  if not public.is_admin() then
    raise exception 'Only admins can delete booking records.';
  end if;

  select *
  into target_booking
  from public.bookings
  where id = target_booking_id
  for update;

  if not found then
    raise exception 'Booking not found.';
  end if;

  if target_booking.deleted_at is not null then
    raise exception 'Booking record is already deleted.';
  end if;

  if target_booking.status <> 'booked' then
    raise exception 'Only booked records can be deleted with this cleanup action.';
  end if;

  if target_booking.payment_status <> 'unpaid' then
    raise exception 'Paid bookings cannot be deleted with this cleanup action.';
  end if;

  update public.bookings
  set
    deleted_at = now(),
    deleted_by_user_id = auth.uid(),
    deleted_reason = 'should_not_count',
    deleted_note = nullif(btrim(deletion_note), '')
  where id = target_booking.id;
end;
$$;

revoke all on function public.delete_booking_that_should_not_count(uuid, text) from public;
grant execute on function public.delete_booking_that_should_not_count(uuid, text) to authenticated;

drop policy "renters read approved guide for booked spaces" on public.guide_sections;

create policy "renters read approved guide for booked spaces"
  on public.guide_sections for select
  to authenticated
  using (
    visibility = 'approved_booking_only'
    and exists (
      select 1
      from public.bookings
      where bookings.space_id = guide_sections.space_id
        and bookings.requester_user_id = auth.uid()
        and bookings.status = 'booked'
        and bookings.deleted_at is null
    )
  );
