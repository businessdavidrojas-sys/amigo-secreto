# Dónde está cada cosa

- **Web:** https://www.galeriadearteindigena.com (dominio oficial). `galeriadearteindigena.com` sin «www» redirige aquí; también las direcciones de Vercel (`galeria-arte-indigena.vercel.app` y la vieja `amigo-secreto-jade-tau.vercel.app`).
- **Repositorio:** github.com/businessdavidrojas-sys/galeria-arte-indigena (antes «amigo-secreto»). Vercel despliega solo cada cambio en `main`.
- **Vercel:** proyecto `galeria-arte-indigena`. Variables: `NEXT_PUBLIC_SITE_URL` (dirección oficial de la web) y `REVALIDAR_SECRETO` (ver `docs/cambios-al-instante.md`).
- **Supabase:** proyecto `oryvkgyxzbooyecsninl`. Tablas `canastas`, `tejedoras` y `administradores`; fotos en el almacén `canastas`. Cambios de estructura en `supabase/migrations/`.
- **Si cambia el dominio:** añadirlo en Vercel, cambiar `NEXT_PUBLIC_SITE_URL` (y `DOMINIO_OFICIAL` en `src/lib/sitio.ts`) y la URL del aviso en `privado.avisar_web()` con una migración nueva.
