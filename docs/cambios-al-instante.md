# Cambios de canastas al instante

La web guarda una copia de la colección para cargar rápido. Para que un cambio hecho en Supabase (una canasta nueva, una vendida, un nombre corregido) se vea enseguida, la base de datos avisa a la web cada vez que cambian las tablas `canastas` o `tejedoras`, y la siguiente visita ya ve los datos nuevos.

**Estado:** activo desde el 15 de diciembre de 2026. Probado en la web en vivo: un cambio de estado se vio en la ficha a los pocos segundos.

## Cómo está montado

- **Web:** `src/app/api/revalidar/route.ts`. Solo responde si la petición trae la clave correcta en la cabecera `x-revalidar-secreto`.
- **Vercel:** la variable `REVALIDAR_SECRETO` (tipo sensible, entorno Production) guarda la clave.
- **Supabase:** la misma clave está en Vault con el nombre `revalidar_secreto`. Los triggers `avisar_web` de `canastas` y `tejedoras` llaman a `privado.avisar_web()`, que manda el aviso con `pg_net`. Ver `supabase/migrations/20261216100000_avisar_web.sql`.
- La clave no está escrita en el código ni en el repositorio.

## Si algo cambia

- **Dominio propio:** cambiar la URL dentro de `privado.avisar_web()` (y en la migración).
- **Cambiar la clave:** poner la nueva en Vercel (y volver a desplegar) y en Vault (`vault.update_secret`).
- **Ver si los avisos llegan:** en Supabase, `select status_code, content, created from net._http_response order by created desc limit 10;`. Debe responder 200.
  - **401:** la clave de Vault y la de Vercel no coinciden.
  - **503:** falta la variable `REVALIDAR_SECRETO` en Vercel o no se volvió a desplegar.
