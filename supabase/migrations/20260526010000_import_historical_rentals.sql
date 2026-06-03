with target_space as (
  select id
  from public.spaces
  where name = 'Paralelo'
    and status = 'active'
  order by created_at
  limit 1
),
historical_rents (
  booking_date,
  requester_name_snapshot,
  quoted_amount,
  payment_status,
  note
) as (
  values
    ('2025-10-02'::date, 'Pablo', 300::numeric, 'paid'::public.payment_status, 'ultra local'),
    ('2025-10-09'::date, 'Pablo', 300::numeric, 'paid'::public.payment_status, 'pablo'),
    ('2025-10-10'::date, 'Pablo', 300::numeric, 'paid'::public.payment_status, 'ultralocal'),
    ('2025-10-14'::date, 'Pablo', 300::numeric, 'paid'::public.payment_status, 'panorama + paula vaca'),
    ('2025-10-23'::date, 'Pablo', 300::numeric, 'paid'::public.payment_status, 'panorama + handre'),
    ('2025-10-24'::date, 'Marco', 150::numeric, 'paid'::public.payment_status, 'descuento de prueba'),
    ('2025-10-31'::date, 'Marco', 150::numeric, 'paid'::public.payment_status, 'descuento de prueba'),
    ('2025-11-07'::date, 'Marco', 150::numeric, 'paid'::public.payment_status, 'descuento de prueba'),
    ('2025-11-10'::date, 'Marco', 150::numeric, 'paid'::public.payment_status, 'descuento de prueba'),
    ('2026-03-18'::date, 'Itzel', 300::numeric, 'paid'::public.payment_status, null),
    ('2026-03-30'::date, 'Itzel', 300::numeric, 'paid'::public.payment_status, null),
    ('2026-04-15'::date, 'Itzel', 300::numeric, 'paid'::public.payment_status, null),
    ('2026-04-22'::date, 'Itzel', 300::numeric, 'paid'::public.payment_status, null),
    ('2026-04-29'::date, 'Itzel', 300::numeric, 'paid'::public.payment_status, null),
    ('2026-05-06'::date, 'Itzel', 300::numeric, 'unpaid'::public.payment_status, null),
    ('2026-05-14'::date, 'Itzel', 300::numeric, 'unpaid'::public.payment_status, null),
    ('2026-05-20'::date, 'Itzel', 300::numeric, 'unpaid'::public.payment_status, null)
)
insert into public.bookings (
  space_id,
  requester_user_id,
  requester_name_snapshot,
  requester_contact_snapshot,
  booking_date,
  quoted_offer_label,
  quoted_offer_type,
  quoted_amount,
  quoted_currency,
  note,
  internal_notes,
  status,
  payment_status,
  source
)
select
  target_space.id,
  null,
  historical_rents.requester_name_snapshot,
  null,
  historical_rents.booking_date,
  'Day Pass',
  'full_day'::public.pricing_type,
  historical_rents.quoted_amount,
  'MXN'::public.currency_code,
  historical_rents.note,
  'historical_rent_import_2026_05_25',
  'booked'::public.booking_status,
  historical_rents.payment_status,
  'internal_manual'::public.booking_source
from target_space
cross join historical_rents
where not exists (
  select 1
  from public.bookings existing_booking
  where existing_booking.space_id = target_space.id
    and existing_booking.booking_date = historical_rents.booking_date
    and existing_booking.status = 'booked'
    and existing_booking.deleted_at is null
);
