create extension if not exists pgcrypto;

create type public.user_role as enum ('admin', 'renter');
create type public.space_status as enum ('active', 'archived');
create type public.pricing_type as enum ('full_day');
create type public.currency_code as enum ('MXN', 'USD', 'BTC');
create type public.booking_status as enum ('pending_approval', 'booked', 'not_approved', 'canceled');
create type public.payment_status as enum ('unpaid', 'paid');
create type public.booking_source as enum ('renter_request', 'internal_manual');
create type public.guide_visibility as enum ('public_summary', 'approved_booking_only');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  whatsapp_contact text,
  role public.user_role not null default 'renter',
  created_by uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.spaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null,
  public_location text not null,
  private_address text not null,
  timezone text not null default 'America/Hermosillo',
  status public.space_status not null default 'active',
  active_pricing_label text not null default 'Day Pass',
  active_pricing_type public.pricing_type not null default 'full_day',
  active_pricing_amount numeric(12, 2) not null default 300,
  active_pricing_currency public.currency_code not null default 'MXN',
  whatsapp_contact_label text not null,
  whatsapp_phone text not null,
  whatsapp_contact_link text not null,
  whatsapp_prefilled_message text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.guide_sections (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  title text not null,
  body text not null,
  sort_order integer not null default 0,
  visibility public.guide_visibility not null default 'approved_booking_only',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  space_id uuid not null references public.spaces(id) on delete cascade,
  requester_user_id uuid references public.profiles(id),
  requester_name_snapshot text not null,
  requester_contact_snapshot text,
  booking_date date not null,
  quoted_offer_label text not null,
  quoted_offer_type public.pricing_type not null,
  quoted_amount numeric(12, 2) not null,
  quoted_currency public.currency_code not null,
  note text,
  internal_notes text,
  status public.booking_status not null default 'pending_approval',
  payment_status public.payment_status not null default 'unpaid',
  source public.booking_source not null default 'renter_request',
  status_page_token uuid not null default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index bookings_one_booked_date_per_space
  on public.bookings (space_id, booking_date)
  where status = 'booked';

create index bookings_space_date_idx on public.bookings (space_id, booking_date);
create index bookings_requester_idx on public.bookings (requester_user_id);
create index guide_sections_space_order_idx on public.guide_sections (space_id, sort_order);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger touch_profiles_updated_at
before update on public.profiles
for each row execute function public.touch_updated_at();

create trigger touch_spaces_updated_at
before update on public.spaces
for each row execute function public.touch_updated_at();

create trigger touch_guide_sections_updated_at
before update on public.guide_sections
for each row execute function public.touch_updated_at();

create trigger touch_bookings_updated_at
before update on public.bookings
for each row execute function public.touch_updated_at();

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.spaces enable row level security;
alter table public.guide_sections enable row level security;
alter table public.bookings enable row level security;

create policy "profiles can read own profile"
  on public.profiles for select
  using (id = auth.uid() or public.is_admin());

create policy "admins manage profiles"
  on public.profiles for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "authenticated users read active spaces"
  on public.spaces for select
  to anon, authenticated
  using (status = 'active');

create policy "admins manage spaces"
  on public.spaces for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "authenticated users read public guide sections"
  on public.guide_sections for select
  to anon, authenticated
  using (visibility = 'public_summary' or public.is_admin());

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
    )
  );

create policy "admins manage guide sections"
  on public.guide_sections for all
  using (public.is_admin())
  with check (public.is_admin());

create policy "renters read own bookings"
  on public.bookings for select
  using (requester_user_id = auth.uid() or public.is_admin());

create policy "renters create own pending requests"
  on public.bookings for insert
  to authenticated
  with check (
    requester_user_id = auth.uid()
    and status = 'pending_approval'
    and source = 'renter_request'
  );

create policy "admins manage bookings"
  on public.bookings for all
  using (public.is_admin())
  with check (public.is_admin());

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

  if exists (
    select 1
    from public.bookings
    where space_id = target_booking.space_id
      and booking_date = target_booking.booking_date
      and status = 'booked'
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
    and id <> target_booking.id;
end;
$$;

insert into public.spaces (
  name,
  description,
  public_location,
  private_address,
  timezone,
  active_pricing_label,
  active_pricing_type,
  active_pricing_amount,
  active_pricing_currency,
  whatsapp_contact_label,
  whatsapp_phone,
  whatsapp_contact_link,
  whatsapp_prefilled_message
) values (
  'Paralelo',
  'Local pequeño en Quinta Díaz / Zona Norte, convertido en tiny office y estudio de podcast. Funciona como oficina privada, coworking para 2 personas, espacio de juntas, lounge y espacio para crear contenido.',
  'Colonia Quinta Diaz',
  'Yaqui 607C, Col. Quinta Díaz, 85110, Ciudad Obregón, Son.',
  'America/Hermosillo',
  'Day Pass',
  'full_day',
  300,
  'MXN',
  'Soporte Paralelo',
  '526621140188',
  'https://wa.me/526621140188',
  'Hola, quiero preguntar sobre Paralelo.'
);

insert into public.guide_sections (space_id, title, body, sort_order, visibility)
select spaces.id, guide.title, guide.body, guide.sort_order, guide.visibility::public.guide_visibility
from public.spaces
cross join (
  values
    ('Bienvenido a Paralelo', 'Paralelo es un espacio pequeño en Quinta Díaz / Zona Norte para trabajar, grabar, reunirse o usar como tiny office por el día.', 1, 'public_summary'),
    ('Qué incluye', 'Uso privado del espacio durante el día reservado, Wi-Fi, A.C., abanico, baño, sofá, escritorios, sillas flexibles, stands de micrófono, monturas para cámara y paneles LED.', 2, 'public_summary'),
    ('Antes de llegar', 'Revisa que tu reserva esté aprobada. Para entrega de llaves o dudas especiales, contacta a Soporte Paralelo por WhatsApp.', 3, 'approved_booking_only'),
    ('Wi-Fi', 'Red: TiemposMejores. Contraseña: vendrantiemposmejores.', 4, 'approved_booking_only'),
    ('Al salir', 'Apaga abanico y A.C., cierra cortina y candados, tira o llévate tu basura y asegúrate de que el espacio quede cerrado correctamente.', 5, 'approved_booking_only')
) as guide(title, body, sort_order, visibility)
where spaces.name = 'Paralelo';
