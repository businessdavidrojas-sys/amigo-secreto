import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

const NOMBRE = "Galería de Arte Indígena";

// Dominio oficial de la web.
const DOMINIO_OFICIAL = "https://www.galeriadearteindigena.com";

// URL pública del sitio: la de NEXT_PUBLIC_SITE_URL si está definida; si no, el
// dominio oficial en Vercel (también en las vistas previas) y, en local, localhost.
export function urlSitio(): string {
  const propia = process.env.NEXT_PUBLIC_SITE_URL;
  if (propia) return propia.replace(/\/+$/, "");
  if (process.env.VERCEL) return DOMINIO_OFICIAL;
  return "http://localhost:3000";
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

// Vista previa al compartir (WhatsApp, Facebook...).
export async function vistaPrevia(
  locale: string,
  datos: { titulo: string; descripcion?: string; imagen?: string | null },
): Promise<Metadata["openGraph"]> {
  // Sin imagen propia: la tarjeta de la galería en su idioma (public/og-es.jpg, og-en.jpg).
  const imagen = datos.imagen ?? `/og-${locale === "en" ? "en" : "es"}.jpg`;
  return {
    siteName: NOMBRE,
    type: "website",
    locale: locale === "en" ? "en_US" : "es_PA",
    title: datos.titulo,
    description: datos.descripcion,
    images: [imagen],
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

// La galería para buscadores (schema.org): tienda y galería de arte en el
// Casco Antiguo, con dirección, horario, teléfono y su ficha de Google Maps.
// La dirección debe coincidir con la del perfil de Google Business.
export function datosGaleria(locale: string, descripcion: string, mapa: string) {
  const base = urlSitio();
  return {
    "@context": "https://schema.org",
    "@type": ["ArtGallery", "Store"],
    "@id": `${base}/#galeria`,
    name: NOMBRE,
    url: `${base}/${locale}`,
    description: descripcion,
    image: [`${base}/galeria/fachada.webp`, `${base}/og-es.jpg`],
    telephone: "+507 6659-0759",
    email: "panama_business@hotmail.com",
    sameAs: ["https://www.instagram.com/galeriadearteindigena/"],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle Primera, edificio 844",
      addressLocality: "Casco Antiguo, Ciudad de Panamá",
      addressCountry: "PA",
    },
    hasMap: mapa,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    knowsLanguage: ["es", "en"],
  };
}

// El sitio, para que Google muestre su nombre en los resultados.
export function datosSitio() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: NOMBRE,
    url: `${urlSitio()}/`,
    inLanguage: routing.locales,
  };
}
