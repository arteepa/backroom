alter table public.spaces
  add column if not exists included_amenities text not null default '';

update public.spaces
set included_amenities = guide_sections.body
from public.guide_sections
where guide_sections.space_id = spaces.id
  and guide_sections.title = 'Qué incluye'
  and guide_sections.visibility = 'public_summary'
  and spaces.included_amenities = '';

update public.spaces
set included_amenities = 'Uso privado del espacio durante el día reservado, Wi-Fi, A.C., abanico, baño, sofá, escritorios, sillas flexibles, stands de micrófono, monturas para cámara y paneles LED.'
where name = 'Paralelo'
  and included_amenities = '';

delete from public.guide_sections
where visibility = 'public_summary'
  and (
    (
      title = 'Bienvenido a Paralelo'
      and body = 'Paralelo es un espacio pequeño en Quinta Díaz / Zona Norte para trabajar, grabar, reunirse o usar como tiny office por el día.'
    )
    or (
      title = 'Qué incluye'
      and body = 'Uso privado del espacio durante el día reservado, Wi-Fi, A.C., abanico, baño, sofá, escritorios, sillas flexibles, stands de micrófono, monturas para cámara y paneles LED.'
    )
  );

update public.guide_sections
set sort_order = case title
  when 'Antes de llegar' then 1
  when 'Wi-Fi' then 2
  when 'Al salir' then 3
  else sort_order
end
where visibility = 'approved_booking_only'
  and title in ('Antes de llegar', 'Wi-Fi', 'Al salir');
