-- La web ya tiene dominio propio: el aviso de cambios (/api/revalidar) va a
-- www.galeriadearteindigena.com. Solo cambia la URL; lo demás es igual que en
-- 20261216100000_avisar_web.sql.

create or replace function privado.avisar_web()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  clave text;
begin
  select decrypted_secret into clave from vault.decrypted_secrets where name = 'revalidar_secreto';
  if clave is not null then
    perform net.http_post(
      url := 'https://www.galeriadearteindigena.com/api/revalidar',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-revalidar-secreto', clave),
      body := '{}'::jsonb
    );
  end if;
  return null;
end;
$$;

revoke all on function privado.avisar_web() from public, anon, authenticated;
