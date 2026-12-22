-- Recuperación en dos pasos: el correo lleva un enlace de un solo uso que caduca en 30 minutos.
-- El código solo cambia cuando el dueño pulsa el enlace y confirma.
create table if not exists public.recuperaciones (
  token_hash text primary key,
  chimenea_id uuid not null references public.chimeneas(id) on delete cascade,
  expires_at timestamptz not null,
  used_at timestamptz
);
alter table public.recuperaciones enable row level security;
revoke all on public.recuperaciones from public, anon, authenticated;

create or replace function public.crear_token(p_slug text, p_token text, p_secret text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  delete from recuperaciones where expires_at < now() - interval '1 day';
  insert into recuperaciones (token_hash, chimenea_id, expires_at)
  select encode(digest(p_token,'sha256'),'hex'), c.id, now() + interval '30 minutes' from chimeneas c where c.slug = p_slug;
end $$;

create or replace function public.usar_token(p_token text, p_code text, p_secret text)
returns json language plpgsql security definer set search_path = public, extensions as $$
declare r recuperaciones; v_c chimeneas;
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  select * into r from recuperaciones where token_hash = encode(digest(p_token,'sha256'),'hex') for update;
  if not found or r.used_at is not null or r.expires_at < now() then return null; end if;
  update recuperaciones set used_at = now() where token_hash = r.token_hash;
  update chimeneas set code_hash = encode(digest(upper(trim(p_code)),'sha256'),'hex') where id = r.chimenea_id returning * into v_c;
  return json_build_object('slug', v_c.slug, 'owner_name', v_c.owner_name);
end $$;

revoke execute on function public.crear_token(text,text,text), public.usar_token(text,text,text) from public, authenticated;
grant execute on function public.crear_token(text,text,text), public.usar_token(text,text,text) to anon;
-- El cambio directo de código ya no se usa.
revoke execute on function public.nuevo_codigo(text,text,text) from anon;
