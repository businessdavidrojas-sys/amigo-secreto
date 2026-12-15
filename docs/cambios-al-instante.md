# Cambios de canastas al instante

La web guarda una copia de la colección para cargar rápido. Sin este aviso, un cambio hecho en Supabase (una canasta nueva, una vendida, un nombre corregido) tarda de 15 a 30 minutos en verse.

Con el aviso, Supabase llama a la web cada vez que cambia una canasta o una tejedora, y la siguiente visita ya ve los datos nuevos.

## Cómo se activa (una sola vez)

1. **Inventar una clave.** Una frase larga que nadie adivine, por ejemplo cuatro o cinco palabras al azar con números. No la compartas ni la pongas en el código.
2. **Vercel:** proyecto → Settings → Environment Variables → añadir `REVALIDAR_SECRETO` con esa clave (entorno Production). Después, Deployments → el último → Redeploy, para que la web la lea.
3. **Supabase:** Database → Webhooks → Create a new hook:
   - Name: `avisar-web-canastas`
   - Table: `canastas` · Events: Insert, Update y Delete
   - Type: HTTP Request · Method: POST
   - URL: `https://amigo-secreto-jade-tau.vercel.app/api/revalidar` (cambiarla cuando haya dominio propio)
   - HTTP Headers: añadir `x-revalidar-secreto` con la misma clave
4. Repetir el paso 3 con la tabla `tejedoras` (nombre `avisar-web-tejedoras`).

## Cómo comprobar que funciona

Cambiar algo pequeño de una canasta en Supabase (por ejemplo, el estado) y recargar su ficha: el cambio debe verse en unos segundos. En Supabase, el webhook muestra cada llamada; debe responder 200.

- **401:** la clave de Supabase y la de Vercel no coinciden.
- **503:** falta la variable `REVALIDAR_SECRETO` en Vercel, o no se hizo el Redeploy.

El código está en `src/app/api/revalidar/route.ts`.
