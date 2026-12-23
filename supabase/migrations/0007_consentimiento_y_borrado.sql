-- Prueba del consentimiento para «próximos proyectos», baja con enlace y borrado programado.

create table if not exists public.suscriptores (
  id uuid primary key default gen_random_uuid(),
  email text,                         -- se vacía al darse de baja
  name text,
  lang text not null default 'es',
  chimenea_slug text,
  consent_at timestamptz not null default now(),
  consent_text text not null,         -- texto exacto que la persona aceptó
  consent_version text not null,
  ip_hash text,                       -- huella de la IP, nunca la IP
  user_agent text,
  unsub_token_hash text not null unique,
  unsubscribed_at timestamptz
);
alter table public.suscriptores enable row level security;

create or replace function public.registrar_consentimiento(
  p_email text, p_name text, p_lang text, p_slug text, p_text text, p_version text, p_ip_hash text, p_ua text, p_token text)
returns void language sql security definer set search_path = public, extensions as $$
  insert into suscriptores (email, name, lang, chimenea_slug, consent_text, consent_version, ip_hash, user_agent, unsub_token_hash)
  values (lower(trim(p_email)), left(trim(p_name), 80), coalesce(p_lang, 'es'), p_slug, p_text, p_version,
          p_ip_hash, left(p_ua, 300), encode(digest(p_token, 'sha256'), 'hex'));
$$;

-- Baja: se borran correo y nombre; queda la fecha de consentimiento y la de baja como prueba.
create or replace function public.darse_de_baja(p_token text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  update suscriptores set email = null, name = null, unsubscribed_at = coalesce(unsubscribed_at, now())
   where unsub_token_hash = encode(digest(p_token, 'sha256'), 'hex');
  get diagnostics n = row_count;
  update chimeneas set news_optin = false
   where slug in (select chimenea_slug from suscriptores where unsub_token_hash = encode(digest(p_token, 'sha256'), 'hex'));
  return n > 0;
end $$;

-- Baja manual (para peticiones que lleguen a hola@): solo desde el panel de Supabase, no desde la web.
create or replace function public.baja_por_correo(p_email text)
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  update suscriptores set email = null, name = null, unsubscribed_at = coalesce(unsubscribed_at, now())
   where email = lower(trim(p_email));
  get diagnostics n = row_count;
  update chimeneas set news_optin = false where email = lower(trim(p_email));
  return n;
end $$;

-- Borrado: chimeneas y deseos desde el 1/2/2027; correos de novedades desde el 1/2/2028 (hora de Madrid).
create or replace function public.purgar()
returns void language plpgsql security definer set search_path = public as $$
begin
  if now() >= timestamptz '2027-02-01 00:00 Europe/Madrid' then
    delete from chimeneas;   -- en cascada: sobres y recuperaciones
  end if;
  if now() >= timestamptz '2028-02-01 00:00 Europe/Madrid' then
    delete from suscriptores;
  end if;
  delete from limites where at < now() - interval '1 day';
  delete from recuperaciones where expires_at < now() - interval '1 day';
end $$;

revoke execute on function public.registrar_consentimiento(text,text,text,text,text,text,text,text,text) from public, authenticated;
grant execute on function public.registrar_consentimiento(text,text,text,text,text,text,text,text,text) to anon;
revoke execute on function public.darse_de_baja(text) from public, authenticated;
grant execute on function public.darse_de_baja(text) to anon;
revoke execute on function public.baja_por_correo(text) from public, anon, authenticated;
revoke execute on function public.purgar() from public, anon, authenticated;

create extension if not exists pg_cron;
select cron.schedule('purgar-diario', '15 3 * * *', 'select public.purgar()');
