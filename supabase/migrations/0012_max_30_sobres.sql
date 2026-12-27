-- Máximo de sobres por chimenea: de 25 a 30 (12 en la repisa + hasta 18 en la cesta). Decidido por Patricia el 27/12/2026.
-- Misma función que en 0005; solo cambia el tope. create or replace conserva los permisos de 0011 (solo service_role).
create or replace function public.dejar_sobre(p_slug text, p_from text, p_msg text, p_size text, p_shape text, p_color text, p_finish text, p_seal text, p_seal_color text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_c chimeneas; v_id uuid;
begin
  select * into v_c from chimeneas where slug = p_slug for update;
  if not found then raise exception 'no_existe'; end if;
  if now() >= coalesce(v_c.unlock_override, unlock_at(v_c.tz)) then raise exception 'cerrada'; end if;
  if (select count(*) from sobres where chimenea_id = v_c.id) >= 30 then raise exception 'llena'; end if;
  insert into sobres (chimenea_id, from_name, msg, size, shape, color, finish, seal, seal_color)
  values (v_c.id, trim(p_from), trim(p_msg), p_size, p_shape, p_color, p_finish, p_seal, p_seal_color)
  returning id into v_id;
  return v_id;
end $$;
