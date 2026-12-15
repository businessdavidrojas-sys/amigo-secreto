# Dónde está cada cosa

- **Web:** https://galeria-arte-indigena.vercel.app (la dirección vieja, amigo-secreto-jade-tau.vercel.app, redirige aquí).
- **Repositorio:** github.com/businessdavidrojas-sys/galeria-arte-indigena (antes «amigo-secreto»). Vercel despliega solo cada cambio en `main`.
- **Vercel:** proyecto `galeria-arte-indigena`. Variables: `NEXT_PUBLIC_SITE_URL` (dirección oficial de la web) y `REVALIDAR_SECRETO` (ver `docs/cambios-al-instante.md`).
- **Supabase:** proyecto `oryvkgyxzbooyecsninl`. Tablas `canastas`, `tejedoras` y `administradores`; fotos en el almacén `canastas`. Cambios de estructura en `supabase/migrations/`.
- **Dominio propio (pendiente):** al tenerlo, añadirlo en Vercel, cambiar `NEXT_PUBLIC_SITE_URL` y la URL del aviso en `privado.avisar_web()`.
