-- Limitación de peticiones por clave (ruta + IP, o ruta + correo), y límite de 200 sobres sin carreras.
create table if not exists public.limites (k text not null, at timestamptz not null default now());
create index if not exists limites_k_at on public.limites (k, at);
alter table public.limites enable row level security;
revoke all on public.limites from public, anon, authenticated;

create or replace function public.limite(p_k text, p_max int, p_secs int)
returns boolean language plpgsql security definer set search_path = public as $$
declare n int;
begin
  delete from limites where k = p_k and at < now() - make_interval(secs => p_secs);
  select count(*) into n from limites where k = p_k;
  if n >= p_max then return false; end if;
  insert into limites (k) values (left(p_k, 200));
  return true;
end $$;

create or replace function public.dejar_sobre(p_slug text, p_from text, p_msg text, p_size text, p_shape text, p_color text, p_finish text, p_seal text, p_seal_color text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_c chimeneas; v_id uuid;
begin
  select * into v_c from chimeneas where slug = p_slug for update;
  if not found then raise exception 'no_existe'; end if;
  if now() >= coalesce(v_c.unlock_override, unlock_at(v_c.tz)) then raise exception 'cerrada'; end if;
  if (select count(*) from sobres where chimenea_id = v_c.id) >= 200 then raise exception 'llena'; end if;
  insert into sobres (chimenea_id, from_name, msg, size, shape, color, finish, seal, seal_color)
  values (v_c.id, trim(p_from), trim(p_msg), p_size, p_shape, p_color, p_finish, p_seal, p_seal_color)
  returning id into v_id;
  return v_id;
end $$;

revoke execute on function public.limite(text,int,int) from public, authenticated;
grant execute on function public.limite(text,int,int) to anon;
