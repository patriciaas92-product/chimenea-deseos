-- Chimenea de deseos: esquema inicial.
-- Las tablas tienen RLS activado y ninguna política: nadie las lee ni escribe directamente.
-- Todo pasa por funciones (security definer) que hacen cumplir las reglas, sobre todo
-- que los mensajes no salgan antes del 1 de enero a las 00:00 en la zona del dueño.

create extension if not exists pgcrypto with schema extensions;

create table public.chimeneas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]{4,40}$'),
  owner_name text not null check (char_length(owner_name) between 1 and 30),
  wall text not null default 'madera' check (wall in ('madera','ladrillo','vichy','rayas','universo','fiesta')),
  email text not null check (char_length(email) <= 254),
  code_hash text not null,
  tz text not null default 'Europe/Madrid',
  news_optin boolean not null default false,
  unlock_override timestamptz, -- solo para pruebas: abre esta chimenea antes de tiempo
  created_at timestamptz not null default now()
);
create unique index chimeneas_code_idx on public.chimeneas (code_hash);
create index chimeneas_email_idx on public.chimeneas (lower(email));

create table public.sobres (
  id uuid primary key default gen_random_uuid(),
  chimenea_id uuid not null references public.chimeneas(id) on delete cascade,
  from_name text not null check (char_length(from_name) between 1 and 30),
  msg text not null check (char_length(msg) between 1 and 500),
  size text not null check (size in ('grande','pequeno')),
  shape text not null check (shape in ('rect','cuadrado')),
  color text not null check (color in ('crema','rosa','terracota','burdeos','mostaza','salvia','noche','lavanda')),
  finish text not null check (finish in ('liso','estampado','satinado')),
  seal text not null check (seal in ('corazon','estrella','flor','ninguno')),
  seal_color text not null check (seal_color in ('rojo','dorado','verde')),
  created_at timestamptz not null default now()
);
create index sobres_chimenea_idx on public.sobres (chimenea_id, created_at);

alter table public.chimeneas enable row level security;
alter table public.sobres enable row level security;
revoke all on public.chimeneas, public.sobres from anon, authenticated;

-- Momento de apertura: 1 de enero de 2027 a las 00:00 en la zona horaria del dueño.
create or replace function public.unlock_at(p_tz text)
returns timestamptz language sql stable as $$
  select ('2027-01-01 00:00:00'::timestamp at time zone p_tz)
$$;

-- Crear chimenea. El código privado se genera en el servidor (aleatorio, ~45 bits) y aquí
-- solo se guarda su huella SHA-256: basta para un código aleatorio y permite buscarlo por índice.
create or replace function public.crear_chimenea(p_slug text, p_name text, p_wall text, p_email text, p_code text, p_tz text, p_news boolean)
returns uuid language plpgsql security definer set search_path = public, extensions as $$
declare v_id uuid;
begin
  if not exists (select 1 from pg_timezone_names where name = p_tz) then p_tz := 'Europe/Madrid'; end if;
  insert into chimeneas (slug, owner_name, wall, email, code_hash, tz, news_optin)
  values (p_slug, trim(p_name), p_wall, lower(trim(p_email)), encode(digest(upper(trim(p_code)),'sha256'),'hex'), coalesce(nullif(p_tz,''),'Europe/Madrid'), p_news)
  returning id into v_id;
  return v_id;
end $$;

-- Vista pública de una chimenea: aspecto de los sobres, sin mensajes ni correo.
create or replace function public.ver_chimenea(p_slug text)
returns json language sql stable security definer set search_path = public as $$
  select json_build_object(
    'slug', c.slug, 'owner_name', c.owner_name, 'wall', c.wall,
    'unlock_at', coalesce(c.unlock_override, unlock_at(c.tz)), 'open', now() >= coalesce(c.unlock_override, unlock_at(c.tz)),
    'sobres', coalesce((select json_agg(json_build_object(
        'id', s.id, 'from_name', s.from_name, 'size', s.size, 'shape', s.shape, 'color', s.color,
        'finish', s.finish, 'seal', s.seal, 'seal_color', s.seal_color) order by s.created_at)
      from sobres s where s.chimenea_id = c.id), '[]'::json))
  from chimeneas c where c.slug = p_slug
$$;

-- Dejar un sobre. Solo antes de la apertura.
create or replace function public.dejar_sobre(p_slug text, p_from text, p_msg text, p_size text, p_shape text, p_color text, p_finish text, p_seal text, p_seal_color text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_c chimeneas; v_id uuid;
begin
  select * into v_c from chimeneas where slug = p_slug;
  if not found then raise exception 'no_existe'; end if;
  if now() >= coalesce(v_c.unlock_override, unlock_at(v_c.tz)) then raise exception 'cerrada'; end if;
  if (select count(*) from sobres where chimenea_id = v_c.id) >= 200 then raise exception 'llena'; end if;
  insert into sobres (chimenea_id, from_name, msg, size, shape, color, finish, seal, seal_color)
  values (v_c.id, trim(p_from), trim(p_msg), p_size, p_shape, p_color, p_finish, p_seal, p_seal_color)
  returning id into v_id;
  return v_id;
end $$;

-- Vista del dueño con su código privado. Los mensajes solo salen a partir de la apertura.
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
        'id', s.id, 'from_name', s.from_name, 'size', s.size, 'shape', s.shape, 'color', s.color,
        'finish', s.finish, 'seal', s.seal, 'seal_color', s.seal_color,
        'msg', case when v_open then s.msg else null end) order by s.created_at)
      from sobres s where s.chimenea_id = v_c.id), '[]'::json));
end $$;

-- Secreto del servidor para las operaciones de recuperación. Se rellena una vez,
-- fuera de las migraciones, con el mismo valor que la variable RECOVERY_SECRET de Vercel.
create table public.app_config (key text primary key, value text not null);
alter table public.app_config enable row level security;
revoke all on public.app_config from anon, authenticated;

create or replace function public.secreto_ok(p_secret text)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from app_config where key = 'recovery_secret' and value = p_secret and length(value) >= 32)
$$;

-- Recuperar: lista las chimeneas de un correo (solo el servidor, con su secreto).
create or replace function public.chimeneas_de_correo(p_email text, p_secret text)
returns table (slug text, owner_name text) language plpgsql stable security definer set search_path = public as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  return query select c.slug, c.owner_name from chimeneas c where lower(c.email) = lower(trim(p_email));
end $$;

-- Cambiar el código al recuperar (solo el servidor, con su secreto).
create or replace function public.nuevo_codigo(p_slug text, p_code text, p_secret text)
returns void language plpgsql security definer set search_path = public, extensions as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  update chimeneas set code_hash = encode(digest(upper(trim(p_code)),'sha256'),'hex') where slug = p_slug;
end $$;

-- La web llama a estas funciones desde su servidor con la clave publicable.
-- Las propias funciones son la barrera: los mensajes no salen antes de la apertura
-- y la recuperación exige el secreto del servidor.
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.crear_chimenea(text,text,text,text,text,text,boolean),
  public.ver_chimenea(text),
  public.dejar_sobre(text,text,text,text,text,text,text,text,text),
  public.abrir_chimenea(text),
  public.chimeneas_de_correo(text,text),
  public.nuevo_codigo(text,text,text) to anon;
