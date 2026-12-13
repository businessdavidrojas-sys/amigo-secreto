import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { canastasDestacadas } from "./canastas";

const NOMBRE = "Galería de Artes Indígenas";

// URL pública del sitio. Con dominio propio se define NEXT_PUBLIC_SITE_URL;
// si no, se usa la URL de producción que Vercel da al compilar.
export function urlSitio(): string {
  const propia = process.env.NEXT_PUBLIC_SITE_URL;
  if (propia) return propia.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  return vercel ? `https://${vercel}` : "http://localhost:3000";
}

// Enlace canónico y versiones en cada idioma de una ruta sin idioma, p. ej. "/coleccion".
export function alternativas(locale: string, ruta: string): Metadata["alternates"] {
  return {
    canonical: `/${locale}${ruta}`,
    languages: {
      ...Object.fromEntries(routing.locales.map((l) => [l, `/${l}${ruta}`])),
      "x-default": `/${routing.defaultLocale}${ruta}`,
    },
  };
}

// Vista previa al compartir (WhatsApp, Facebook...). Sin imagen propia, usa la
// foto de la primera pieza destacada.
export async function vistaPrevia(
  locale: string,
  datos: { titulo: string; descripcion?: string; imagen?: string | null },
): Promise<Metadata["openGraph"]> {
  const imagen =
    datos.imagen ?? (await canastasDestacadas(locale)).find((c) => c.fotoUrl)?.fotoUrl ?? undefined;
  return {
    siteName: NOMBRE,
    type: "website",
    locale: locale === "en" ? "en_US" : "es_PA",
    title: datos.titulo,
    description: datos.descripcion,
    images: imagen ? [imagen] : undefined,
  };
}

// Metadatos completos de una página: título, descripción, idiomas y vista previa.
export async function metadatosPagina(
  locale: string,
  ruta: string,
  datos: { titulo: string; descripcion?: string; imagen?: string | null },
): Promise<Metadata> {
  return {
    title: datos.titulo,
    description: datos.descripcion,
    alternates: alternativas(locale, ruta),
    openGraph: await vistaPrevia(locale, datos),
  };
}
