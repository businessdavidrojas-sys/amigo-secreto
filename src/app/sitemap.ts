import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { temas } from "@/content/contenido";
import { canastasColeccion } from "@/lib/canastas";
import { urlSitio } from "@/lib/sitio";

// Mapa del sitio para buscadores: cada página en cada idioma, con sus versiones
// y las fotos de cada canasta (para Google Imágenes).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = urlSitio();
  const canastas = await canastasColeccion("es", {});
  const fotos: Record<string, string[]> = Object.fromEntries(
    canastas.map((c) => [`/coleccion/${c.slug}`, [c.fotoUrl, c.fotoUrl2].filter((u): u is string => !!u)]),
  );
  fotos["/descubre/como-se-teje-una-hosig-di"] = [`${base}/descubre/tejido-en-proceso.webp`];
  fotos["/visitanos"] = ["fachada", "pasillo", "vitrina", "estanteria", "mascaras-pared", "mascaras-interior"].map(
    (f) => `${base}/galeria/${f}.webp`,
  );
  const rutas = [
    "",
    "/coleccion",
    "/descubre",
    "/nosotros",
    "/visitanos",
    ...temas.map((t) => `/descubre/${t.slug}`),
    ...canastas.map((c) => `/coleccion/${c.slug}`),
  ];
  return rutas.flatMap((ruta) =>
    routing.locales.map((l) => ({
      url: `${base}/${l}${ruta}`,
      ...(fotos[ruta]?.length ? { images: fotos[ruta] } : {}),
      alternates: {
        languages: {
          ...Object.fromEntries(routing.locales.map((x) => [x, `${base}/${x}${ruta}`])),
          "x-default": `${base}/${routing.defaultLocale}${ruta}`,
        },
      },
    })),
  );
}
