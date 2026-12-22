-- El secreto de recuperación no se guarda en claro: solo su huella SHA-256
-- (clave 'recovery_secret_sha256' en app_config, insertada a mano, fuera del repositorio).
create or replace function public.secreto_ok(p_secret text)
returns boolean language sql stable security definer set search_path = public, extensions as $$
  select p_secret is not null and length(p_secret) >= 32 and exists (
    select 1 from app_config where key = 'recovery_secret_sha256' and value = encode(digest(p_secret,'sha256'),'hex'))
$$;
revoke execute on function public.secreto_ok(text) from public, anon, authenticated;

alter function public.unlock_at(text) set search_path = pg_catalog;
