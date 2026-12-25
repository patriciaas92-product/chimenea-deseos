-- Revisión del 25/12: baja completa por correo, longitudes en el consentimiento, enlaces de recuperación
-- que se anulan entre sí, permisos sobrantes fuera y purga cada hora.

-- Si no se pudo guardar la prueba del consentimiento, se anula la casilla de esa chimenea.
create or replace function public.anular_novedades(p_slug text)
returns void language sql security definer set search_path = public as $$
  update chimeneas set news_optin = false where slug = p_slug;
$$;

create or replace function public.registrar_consentimiento(
  p_email text, p_name text, p_lang text, p_slug text, p_text text, p_version text, p_ip_hash text, p_ua text, p_token text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if p_email is null or char_length(p_email) > 254 or char_length(coalesce(p_text, '')) not between 1 and 500
     or char_length(coalesce(p_version, '')) not between 1 and 40 or char_length(coalesce(p_slug, '')) > 60
     or char_length(coalesce(p_ip_hash, '')) > 64 or char_length(coalesce(p_token, '')) not between 20 and 100
     or coalesce(p_lang, 'es') not in ('es', 'en') then
    raise exception 'datos';
  end if;
  insert into suscriptores (email, name, lang, chimenea_slug, consent_text, consent_version, ip_hash, user_agent, unsub_token_hash)
  values (lower(trim(p_email)), left(trim(p_name), 80), coalesce(p_lang, 'es'), p_slug, p_text, p_version,
          p_ip_hash, left(p_ua, 300), encode(digest(p_token, 'sha256'), 'hex'));
end $$;

-- La baja con un clic da de baja a la persona entera: todas sus altas y todas sus chimeneas con ese correo.
create or replace function public.darse_de_baja(p_token text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare v_email text; v_found boolean;
begin
  select email, true into v_email, v_found from suscriptores
   where unsub_token_hash = encode(digest(p_token, 'sha256'), 'hex');
  if not coalesce(v_found, false) then return false; end if;
  update suscriptores set email = null, name = null, unsubscribed_at = coalesce(unsubscribed_at, now())
   where unsub_token_hash = encode(digest(p_token, 'sha256'), 'hex') or (v_email is not null and email = v_email);
  if v_email is not null then
    update chimeneas set news_optin = false where email = v_email;
  end if;
  return true;
end $$;

-- Usar un enlace de recuperación anula los demás pendientes de esa chimenea.
create or replace function public.usar_token(p_token text, p_code text, p_secret text)
returns json language plpgsql security definer set search_path = public, extensions as $$
declare r recuperaciones; v_c chimeneas;
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  select * into r from recuperaciones where token_hash = encode(digest(p_token,'sha256'),'hex') for update;
  if not found or r.used_at is not null or r.expires_at < now() then return null; end if;
  update recuperaciones set used_at = now() where chimenea_id = r.chimenea_id and used_at is null;
  update chimeneas set code_hash = encode(digest(upper(trim(p_code)),'sha256'),'hex') where id = r.chimenea_id returning * into v_c;
  return json_build_object('slug', v_c.slug, 'owner_name', v_c.owner_name);
end $$;

revoke execute on function public.anular_novedades(text) from public, authenticated;
grant execute on function public.anular_novedades(text) to anon;
revoke execute on function public.registrar_consentimiento(text,text,text,text,text,text,text,text,text) from public, authenticated;
grant execute on function public.registrar_consentimiento(text,text,text,text,text,text,text,text,text) to anon;
revoke execute on function public.darse_de_baja(text) from public, authenticated;
grant execute on function public.darse_de_baja(text) to anon;
revoke execute on function public.usar_token(text,text,text) from public, authenticated;
grant execute on function public.usar_token(text,text,text) to anon;

revoke all on public.suscriptores from public, anon, authenticated;
revoke all on public.limites from public, anon, authenticated;
drop function if exists public.nuevo_codigo(text,text,text);

-- Purga cada hora (los límites de intentos duran así como mucho 48 horas, como dice la política).
select cron.unschedule('purgar-diario');
select cron.schedule('purgar-cada-hora', '15 * * * *', 'select public.purgar()');

-- La vista pública (por enlace, sin código) nunca devuelve quién firmó cada sobre: solo la dueña lo ve, con su código.
create or replace function public.ver_chimenea(p_slug text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'slug', c.slug, 'owner_name', c.owner_name, 'wall', c.wall, 'lang', c.lang,
    'unlock_at', coalesce(c.unlock_override, unlock_at(c.tz)), 'open', now() >= coalesce(c.unlock_override, unlock_at(c.tz)),
    'sobres', coalesce((select json_agg(json_build_object(
        'id', s.id, 'from_name', null,
        'size', s.size, 'shape', s.shape, 'color', s.color,
        'finish', s.finish, 'seal', s.seal, 'seal_color', s.seal_color) order by s.created_at)
      from sobres s where s.chimenea_id = c.id), '[]'::json))
  from chimeneas c where c.slug = p_slug
$$;
