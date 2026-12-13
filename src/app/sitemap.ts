import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { temas } from "@/content/contenido";
import { canastasSlugs } from "@/lib/canastas";
import { urlSitio } from "@/lib/sitio";

// Mapa del sitio para buscadores: cada página en cada idioma, con sus versiones.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = urlSitio();
  const rutas = [
    "",
    "/coleccion",
    "/descubre",
    "/nosotros",
    "/visitanos",
    ...temas.map((t) => `/descubre/${t.slug}`),
    ...(await canastasSlugs()).map((s) => `/coleccion/${s}`),
  ];
  return rutas.flatMap((ruta) =>
    routing.locales.map((l) => ({
      url: `${base}/${l}${ruta}`,
      alternates: {
        languages: Object.fromEntries(routing.locales.map((x) => [x, `${base}/${x}${ruta}`])),
      },
    })),
  );
}
