-- Idioma del dueño de la chimenea (es / en): lo usan los correos y la vista previa del enlace.
alter table public.chimeneas add column if not exists lang text not null default 'es' check (lang in ('es', 'en'));

drop function if exists public.crear_chimenea(text,text,text,text,text,text,boolean);
create or replace function public.crear_chimenea(p_slug text, p_name text, p_wall text, p_email text, p_code text, p_tz text, p_news boolean, p_lang text default 'es')
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare v_id uuid;
begin
  if not exists (select 1 from pg_timezone_names where name = p_tz) then p_tz := 'Europe/Madrid'; end if;
  if p_lang is null or p_lang not in ('es', 'en') then p_lang := 'es'; end if;
  insert into chimeneas (slug, owner_name, wall, email, code_hash, tz, news_optin, lang)
  values (p_slug, trim(p_name), p_wall, lower(trim(p_email)), encode(digest(upper(trim(p_code)),'sha256'),'hex'), coalesce(nullif(p_tz,''),'Europe/Madrid'), p_news, p_lang)
  returning id into v_id;
  return v_id;
end $$;

create or replace function public.ver_chimenea(p_slug text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'slug', c.slug, 'owner_name', c.owner_name, 'wall', c.wall, 'lang', c.lang,
    'unlock_at', coalesce(c.unlock_override, unlock_at(c.tz)), 'open', now() >= coalesce(c.unlock_override, unlock_at(c.tz)),
    'sobres', coalesce((select json_agg(json_build_object(
        'id', s.id, 'from_name', s.from_name, 'size', s.size, 'shape', s.shape, 'color', s.color,
        'finish', s.finish, 'seal', s.seal, 'seal_color', s.seal_color) order by s.created_at)
      from sobres s where s.chimenea_id = c.id), '[]'::json))
  from chimeneas c where c.slug = p_slug
$$;

revoke execute on function public.crear_chimenea(text,text,text,text,text,text,boolean,text) from public, authenticated;
grant execute on function public.crear_chimenea(text,text,text,text,text,text,boolean,text) to anon;
