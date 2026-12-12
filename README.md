# Galería de Artes Indígenas

Sitio web de la Galería de Artes Indígenas (Casco Antiguo, Panamá): Next.js (App Router), Tailwind CSS, next-intl (español e inglés) y Supabase para las canastas y las fotos.

Plan y textos: `docs/plan.md` y `docs/contenido.md`. Propuesta visual: `docs/diseno/propuesta.html`. Esquema de base de datos y reglas de acceso: `supabase/migrations/`.

## Desarrollo

```bash
npm install
cp .env.example .env.local   # y completa las dos variables de Supabase
npm run dev
```

Abre http://localhost:3000 (redirige a `/es` o `/en` según el navegador).

## Variables de entorno

| Variable | Qué es |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Clave publicable de Supabase (la que sí puede ir en el navegador) |

Nunca pongas la clave secreta (`service_role`) en estas variables ni en el código.

## Despliegue (Vercel)

1. En Vercel, importa este repositorio de GitHub.
2. En *Environment Variables*, agrega las dos variables de arriba.
3. Deploy. Cada `git push` a la rama publica una nueva versión.
4. Cuando haya dominio, agrégalo en *Settings → Domains* y sigue las instrucciones de DNS que muestre Vercel.

Antes de publicar en el dominio final: revisar que no queden piezas de prueba (`PRUEBA ·`) en la base de datos, y que la página Nosotros tenga la aprobación del señor Erasmo.
