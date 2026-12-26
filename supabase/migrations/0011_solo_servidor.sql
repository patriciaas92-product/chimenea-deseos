-- Revisión de seguridad 26/12 (S5.7): las funciones solo se pueden llamar con la clave secreta del servidor.
-- APLICAR SOLO DESPUÉS de poner SUPABASE_SECRET_KEY en Vercel y redesplegar; si no, la web deja de funcionar.
do $$
declare f record;
begin
  for f in select p.oid::regprocedure as sig from pg_proc p join pg_namespace n on n.oid = p.pronamespace
            where n.nspname = 'public' and p.prokind = 'f' loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
    execute format('grant execute on function %s to service_role', f.sig);
  end loop;
end $$;
alter default privileges in schema public revoke execute on functions from public, anon, authenticated;

