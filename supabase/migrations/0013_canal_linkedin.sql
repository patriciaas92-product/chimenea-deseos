-- Canal «li» (LinkedIn) para medir los enlaces de los posts (28/12/2026). La web ya lo envía desde el commit de la portada.
alter table public.eventos drop constraint if exists eventos_canal_check;
alter table public.eventos add constraint eventos_canal_check check (canal is null or canal in ('wa','ig','correo','copia','nativo','directo','li'));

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
          case when p_canal in ('wa','ig','correo','copia','nativo','directo','li') then p_canal end,
          case when p_disp in ('movil','ordenador') then p_disp end);
end $$;
