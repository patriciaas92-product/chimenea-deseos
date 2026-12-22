-- El dueño (con su código) puede cambiar el papel de pared de su chimenea.
create or replace function public.cambiar_pared(p_code text, p_wall text)
returns boolean language plpgsql security definer set search_path = public, extensions as $$
declare n int;
begin
  if p_wall not in ('madera','ladrillo','vichy','rayas','universo','fiesta') then return false; end if;
  update chimeneas set wall = p_wall where code_hash = encode(digest(upper(trim(p_code)),'sha256'),'hex');
  get diagnostics n = row_count;
  return n > 0;
end $$;

revoke execute on function public.cambiar_pared(text,text) from public, authenticated;
grant execute on function public.cambiar_pared(text,text) to anon;
