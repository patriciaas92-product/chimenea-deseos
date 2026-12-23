-- Sorpresa: el nombre de quien deja el sobre no se ve hasta el 1 de enero (ni para la dueña ni para visitantes).
create or replace function public.ver_chimenea(p_slug text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'slug', c.slug, 'owner_name', c.owner_name, 'wall', c.wall, 'lang', c.lang,
    'unlock_at', coalesce(c.unlock_override, unlock_at(c.tz)), 'open', now() >= coalesce(c.unlock_override, unlock_at(c.tz)),
    'sobres', coalesce((select json_agg(json_build_object(
        'id', s.id,
        'from_name', case when now() >= coalesce(c.unlock_override, unlock_at(c.tz)) then s.from_name else null end,
        'size', s.size, 'shape', s.shape, 'color', s.color,
        'finish', s.finish, 'seal', s.seal, 'seal_color', s.seal_color) order by s.created_at)
      from sobres s where s.chimenea_id = c.id), '[]'::json))
  from chimeneas c where c.slug = p_slug
$$;

create or replace function public.abrir_chimenea(p_code text)
returns json language plpgsql stable security definer set search_path = public, extensions as $$
declare v_c chimeneas; v_open boolean;
begin
  select * into v_c from chimeneas where code_hash = encode(digest(upper(trim(p_code)),'sha256'),'hex');
  if not found then return null; end if;
  v_open := now() >= coalesce(v_c.unlock_override, unlock_at(v_c.tz));
  return json_build_object(
    'slug', v_c.slug, 'owner_name', v_c.owner_name, 'wall', v_c.wall,
    'unlock_at', coalesce(v_c.unlock_override, unlock_at(v_c.tz)), 'open', v_open,
    'sobres', coalesce((select json_agg(json_build_object(
        'id', s.id,
        'from_name', case when v_open then s.from_name else null end,
        'size', s.size, 'shape', s.shape, 'color', s.color,
        'finish', s.finish, 'seal', s.seal, 'seal_color', s.seal_color,
        'msg', case when v_open then s.msg else null end) order by s.created_at)
      from sobres s where s.chimenea_id = v_c.id), '[]'::json));
end $$;
