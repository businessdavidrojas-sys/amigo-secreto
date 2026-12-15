-- Cambios al instante: cada vez que cambian las canastas o las tejedoras,
-- la base de datos avisa a la web (/api/revalidar) para que deje de servir
-- su copia guardada. La clave del aviso vive en Supabase Vault con el nombre
-- 'revalidar_secreto' (la misma que REVALIDAR_SECRETO en Vercel); no se
-- escribe aquí. Si cambia el dominio de la web, cambiar la URL de abajo.

create extension if not exists pg_net with schema extensions;

create schema if not exists privado;
revoke all on schema privado from public, anon, authenticated;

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
      url := 'https://amigo-secreto-jade-tau.vercel.app/api/revalidar',
      headers := jsonb_build_object('Content-Type', 'application/json', 'x-revalidar-secreto', clave),
      body := '{}'::jsonb
    );
  end if;
  return null;
end;
$$;

revoke all on function privado.avisar_web() from public, anon, authenticated;

drop trigger if exists avisar_web on public.canastas;
create trigger avisar_web
  after insert or update or delete on public.canastas
  for each statement execute function privado.avisar_web();

drop trigger if exists avisar_web on public.tejedoras;
create trigger avisar_web
  after insert or update or delete on public.tejedoras
  for each statement execute function privado.avisar_web();
