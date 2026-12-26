-- Analítica propia y anónima: cada fila es «pasó esto», sin IP, sin cookie, sin correo y sin ningún
-- identificador de persona ni de chimenea. Sirve para el embudo y el bucle viral, y sobrevive al
-- borrado de las chimeneas del 31/01/2027. Se borra el 31/01/2028.
create table if not exists public.eventos (
  id bigserial primary key,
  at timestamptz not null default now(),
  tipo text not null check (tipo ~ '^[a-z_]{2,30}$'),
  dato text check (dato is null or dato ~ '^[a-z0-9_]{1,30}$'),
  lang text check (lang in ('es', 'en')),
  canal text check (canal is null or canal in ('wa','ig','correo','copia','nativo','directo')),
  disp text check (disp is null or disp in ('movil','ordenador'))
);
create index if not exists eventos_tipo_at_idx on public.eventos (tipo, at);
alter table public.eventos enable row level security;
revoke all on public.eventos from public, anon, authenticated;

create or replace function public.registrar_evento(p_tipo text, p_dato text, p_lang text, p_canal text default null, p_disp text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_tipo not in ('portada','crear_inicio','crear_ok','compartir','visita','sobre_inicio','sobre_ok',
                    'mi_entra','leidos_todos','pdf','aviso_ok','apagada','opinion_ok',
                    'portfolio','correo_ok','correo_error','limite','pared_cambio','desde_correo') then
    return;
  end if;
  insert into eventos (tipo, dato, lang, canal, disp)
  values (p_tipo, nullif(left(regexp_replace(lower(coalesce(p_dato, '')), '[^a-z0-9_]', '', 'g'), 30), ''),
          case when p_lang in ('es', 'en') then p_lang end,
          case when p_canal in ('wa','ig','correo','copia','nativo','directo') then p_canal end,
          case when p_disp in ('movil','ordenador') then p_disp end);
end $$;
revoke execute on function public.registrar_evento(text,text,text,text,text) from public, authenticated;
grant execute on function public.registrar_evento(text,text,text,text,text) to anon;

-- Opiniones del 1 de enero («¿Te ha gustado?»). Sin correo ni chimenea asociada. El nombre solo
-- se guarda si la persona marca que se puede publicar su comentario con su nombre.
create table if not exists public.opiniones (
  id bigserial primary key,
  at timestamptz not null default now(),
  texto text not null check (char_length(texto) between 1 and 500),
  nombre text check (nombre is null or char_length(nombre) between 1 and 30),
  publicar boolean not null default false,
  consent_text text,
  lang text check (lang in ('es', 'en'))
);
alter table public.opiniones enable row level security;
revoke all on public.opiniones from public, anon, authenticated;

create or replace function public.dejar_opinion(p_texto text, p_nombre text, p_publicar boolean, p_consent text, p_lang text)
returns void language plpgsql security definer set search_path = public as $$
begin
  if char_length(coalesce(trim(p_texto), '')) not between 1 and 500 then raise exception 'datos'; end if;
  insert into opiniones (texto, nombre, publicar, consent_text, lang)
  values (trim(p_texto),
          case when coalesce(p_publicar, false) then nullif(left(trim(coalesce(p_nombre, '')), 30), '') end,
          coalesce(p_publicar, false),
          case when coalesce(p_publicar, false) then left(p_consent, 300) end,
          case when p_lang in ('es', 'en') then p_lang end);
end $$;
revoke execute on function public.dejar_opinion(text,text,boolean,text,text) from public, authenticated;
grant execute on function public.dejar_opinion(text,text,boolean,text,text) to anon;

-- Personalización elegida, anónima (sin nombre, texto, chimenea ni persona). Sobrevive al borrado
-- del 31/01/2027 para saber qué gusta en la edición de 2028. Se borra el 31/01/2028.
create table if not exists public.configuraciones (
  id bigserial primary key,
  at timestamptz not null default now(),
  tipo text not null check (tipo in ('sobre', 'chimenea')),
  wall text, size text, shape text, color text, finish text, seal text, seal_color text,
  distintos int check (distintos between 0 and 10),   -- opciones que difieren de las de serie
  toques int check (toques between 0 and 200),        -- veces que tocó alguna opción
  largo int check (largo between 0 and 600)           -- caracteres del deseo (no el texto)
);
alter table public.configuraciones enable row level security;
revoke all on public.configuraciones from public, anon, authenticated;

create or replace function public.registrar_config(p_tipo text, p_wall text, p_size text, p_shape text, p_color text,
  p_finish text, p_seal text, p_seal_color text, p_distintos int, p_toques int, p_largo int)
returns void language plpgsql security definer set search_path = public as $$
begin
  if p_tipo not in ('sobre', 'chimenea') then return; end if;
  insert into configuraciones (tipo, wall, size, shape, color, finish, seal, seal_color, distintos, toques, largo)
  values (p_tipo, left(p_wall, 20), left(p_size, 20), left(p_shape, 20), left(p_color, 20), left(p_finish, 20),
          left(p_seal, 20), left(p_seal_color, 20), least(greatest(p_distintos, 0), 10),
          least(greatest(p_toques, 0), 200), least(greatest(p_largo, 0), 600));
end $$;
revoke execute on function public.registrar_config(text,text,text,text,text,text,text,text,int,int,int) from public, authenticated;
grant execute on function public.registrar_config(text,text,text,text,text,text,text,text,int,int,int) to anon;

-- Resumen para el panel. Solo con la clave del servidor.
create or replace function public.kpis(p_secret text, p_desde timestamptz default '2026-12-01')
returns json language plpgsql security definer set search_path = public as $$
declare v json;
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  select json_build_object(
    'eventos', (select coalesce(json_object_agg(k, n), '{}') from (
        select tipo || coalesce(':' || dato, '') as k, count(*) as n from eventos where at >= p_desde group by 1) e),
    'por_dia', (select coalesce(json_agg(d order by d.dia), '[]') from (
        select date_trunc('day', at at time zone 'Europe/Madrid')::date as dia,
               count(*) filter (where tipo = 'crear_ok') as chimeneas,
               count(*) filter (where tipo = 'sobre_ok') as sobres,
               count(*) filter (where tipo = 'portada') as portada
          from eventos where at >= p_desde group by 1) d),
    'por_canal', (select coalesce(json_object_agg(k, n), '{}') from (
        select tipo || ':' || coalesce(canal, 'directo') as k, count(*) as n from eventos
         where at >= p_desde and tipo in ('visita','sobre_inicio','sobre_ok') group by 1) c),
    'por_disp', (select coalesce(json_object_agg(k, n), '{}') from (
        select tipo || ':' || disp as k, count(*) as n from eventos
         where at >= p_desde and disp is not null and tipo in ('portada','crear_inicio','crear_ok','visita','sobre_inicio','sobre_ok') group by 1) d),
    'por_hora', (select coalesce(json_agg(h order by h.hora), '[]') from (
        select extract(hour from at at time zone 'Europe/Madrid')::int as hora,
               count(*) filter (where tipo = 'crear_ok') as chimeneas,
               count(*) filter (where tipo = 'sobre_ok') as sobres
          from eventos where at >= p_desde and tipo in ('crear_ok','sobre_ok') group by 1) h),
    'hoy', (select json_build_object(
        'correos', count(*) filter (where tipo = 'correo_ok'),
        'correo_error', count(*) filter (where tipo = 'correo_error'),
        'limites', count(*) filter (where tipo = 'limite'))
        from eventos where at >= date_trunc('day', now() at time zone 'UTC') at time zone 'UTC'),
    'config', (select json_build_object(
        'sobres', count(*) filter (where tipo = 'sobre'),
        'sobres_personalizados', count(*) filter (where tipo = 'sobre' and distintos > 0),
        'toques_medios', round(avg(toques) filter (where tipo = 'sobre'), 1),
        'largo_medio', round(avg(largo) filter (where tipo = 'sobre')),
        'chimeneas_pared_cambiada', count(*) filter (where tipo = 'chimenea' and distintos > 0),
        'chimeneas', count(*) filter (where tipo = 'chimenea'))
      from configuraciones where at >= p_desde),
    'config_top', (select coalesce(json_object_agg(k, n), '{}') from (
        select campo || ':' || valor as k, count(*) as n from configuraciones,
          lateral (values ('wall', wall), ('size', size), ('shape', shape), ('color', color),
                          ('finish', finish), ('seal', seal), ('seal_color', seal_color)) v(campo, valor)
         where at >= p_desde and valor is not null group by 1) t),
    'chimeneas', (select count(*) from chimeneas),
    'chimeneas_con_sobre', (select count(*) from chimeneas c where exists (select 1 from sobres s where s.chimenea_id = c.id)),
    'chimeneas_12', (select count(*) from chimeneas c where (select count(*) from sobres s where s.chimenea_id = c.id) >= 12),
    'sobres', (select count(*) from sobres),
    'novedades', (select count(*) from suscriptores where email is not null),
    'opiniones', (select coalesce(json_agg(o order by o.at desc), '[]') from (
        select at, texto, nombre, publicar, lang from opiniones order by at desc limit 100) o),
    'idiomas', (select coalesce(json_object_agg(lang, n), '{}') from (select lang, count(*) n from chimeneas group by 1) l)
  ) into v;
  return v;
end $$;
revoke execute on function public.kpis(text,timestamptz) from public, authenticated;
grant execute on function public.kpis(text,timestamptz) to anon;

-- Borrado de los eventos con el resto, el 31/01/2028.
create or replace function public.purgar()
returns void language plpgsql security definer set search_path = public as $$
begin
  if now() >= timestamptz '2027-02-01 00:00 Europe/Madrid' then
    delete from chimeneas;   -- en cascada: sobres y recuperaciones
  end if;
  if now() >= timestamptz '2028-02-01 00:00 Europe/Madrid' then
    delete from suscriptores;
    delete from eventos;
    delete from opiniones;
    delete from configuraciones;
  end if;
  delete from limites where at < now() - interval '1 day';
  delete from recuperaciones where expires_at < now() - interval '1 day';
end $$;
revoke execute on function public.purgar() from public, anon, authenticated;

-- Aviso del 1 de enero a cada dueña con al menos un sobre («Tus deseos ya se pueden abrir»).
-- Lo envía una tarea diaria de Vercel por tandas, para no pasar del límite diario de Resend.
alter table public.chimeneas add column if not exists aviso_apertura_at timestamptz;

create or replace function public.avisos_pendientes(p_secret text, p_limit int)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  return (select coalesce(json_agg(x), '[]') from (
    select c.slug, c.owner_name as name, c.email, c.lang, count(s.id) as n
      from chimeneas c join sobres s on s.chimenea_id = c.id
     where c.aviso_apertura_at is null
       and now() >= coalesce(c.unlock_override, unlock_at(c.tz))
     group by c.id
     order by min(coalesce(c.unlock_override, unlock_at(c.tz))), c.created_at
     limit least(greatest(p_limit, 0), 100)) x);
end $$;
revoke execute on function public.avisos_pendientes(text,int) from public, authenticated;
grant execute on function public.avisos_pendientes(text,int) to anon;

create or replace function public.marcar_avisos(p_secret text, p_slugs text[])
returns void language plpgsql security definer set search_path = public as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  update chimeneas set aviso_apertura_at = now() where slug = any(p_slugs) and aviso_apertura_at is null;
end $$;
revoke execute on function public.marcar_avisos(text,text[]) from public, authenticated;
grant execute on function public.marcar_avisos(text,text[]) to anon;

-- Diario de lanzamiento de Patricia (lo rellena ella desde el editor SQL): sirve para cruzar sus
-- acciones con los picos de eventos y practicar SQL. Sin datos personales de nadie.
create table if not exists public.diario (
  id bigserial primary key,
  at timestamptz not null default now(),
  accion text not null check (char_length(accion) between 1 and 300),
  canal text
);
alter table public.diario enable row level security;
revoke all on public.diario from public, anon, authenticated;

-- Recordatorio del 30/12 a cada dueña cuya chimenea sigue cerrada: «quedan pocos días, vuelve a compartirla».
alter table public.chimeneas add column if not exists recordatorio_at timestamptz;

create or replace function public.recordatorios_pendientes(p_secret text, p_limit int)
returns json language plpgsql security definer set search_path = public as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  return (select coalesce(json_agg(x), '[]') from (
    select c.slug, c.owner_name as name, c.email, c.lang,
           (select count(*) from sobres s where s.chimenea_id = c.id) as n
      from chimeneas c
     where c.recordatorio_at is null
       and c.created_at < now() - interval '24 hours'  -- quien la creó hace menos de un día acaba de recibir la bienvenida
       and now() < coalesce(c.unlock_override, unlock_at(c.tz))
     order by c.created_at
     limit least(greatest(p_limit, 0), 100)) x);
end $$;
revoke execute on function public.recordatorios_pendientes(text,int) from public, authenticated;
grant execute on function public.recordatorios_pendientes(text,int) to anon;

create or replace function public.marcar_recordatorios(p_secret text, p_slugs text[])
returns void language plpgsql security definer set search_path = public as $$
begin
  if not secreto_ok(p_secret) then raise exception 'no_autorizado'; end if;
  update chimeneas set recordatorio_at = now() where slug = any(p_slugs) and recordatorio_at is null;
end $$;
revoke execute on function public.marcar_recordatorios(text,text[]) from public, authenticated;
grant execute on function public.marcar_recordatorios(text,text[]) to anon;
