import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import GaleriaFicha from "@/components/GaleriaFicha";
import { canastaPorSlug, canastasSlugs } from "@/lib/canastas";
import { metadatosPagina } from "@/lib/sitio";

const WHATSAPP = "https://wa.me/50766590759";

// El título de la pestaña y de Google es el nombre de la canasta.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = await canastaPorSlug(slug, locale);
  if (!c) return { title: "Galería de Artes Indígenas" };
  const t = await getTranslations({ locale, namespace: "ficha" });
  return metadatosPagina(locale, `/coleccion/${slug}`, {
    titulo: `${c.nombre} · Galería de Artes Indígenas`,
    descripcion: c.descripcion ?? t("autenticidad"),
    imagen: c.fotoUrls[0],
  });
}

// Genera una ficha por cada canasta y por cada idioma al compilar.
export async function generateStaticParams() {
  const slugs = await canastasSlugs();
  return routing.locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export default async function FichaCanasta({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const c = await canastaPorSlug(slug, locale);
  if (!c) notFound();

  const t = await getTranslations("ficha");
  const v = await getTranslations("valores");

  const medidas = c.altoCm && c.diametroCm ? `${c.altoCm} × ${c.diametroCm} cm` : null;

  // Enlaces a los temas de Descubre que explican esta pieza (páginas en el paso 6).
  const temas = [
    c.tintes.length > 0 && { href: `/${locale}/descubre/de-palma-a-canasta`, texto: t("tema_palma") },
    c.puntada && { href: `/${locale}/descubre/como-se-teje-una-hosig-di`, texto: t("tema_teje") },
    { href: `/${locale}/descubre/wounaan-y-embera`, texto: t("tema_pueblos") },
  ].filter(Boolean) as { href: string; texto: string }[];

  const mensaje = encodeURIComponent(t("mensaje", { nombre: c.nombre }));

  const fichaTecnica: [string, string | null][] = [
    [t("medidas"), medidas],
    [t("puntada"), c.puntada ? v(c.puntada) : null],
    [t("diseno"), c.diseno ? v(c.diseno) : null],
    [t("tintes"), c.tintes.length ? c.tintes.map((x) => (v.has(x) ? v(x) : x)).join(", ") : null],
    [t("fibras"), t("fibras_valor")],
  ];

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-12">
      <Link href={`/${locale}/coleccion`} className="text-sm font-semibold text-tierra">
        {t("volver")}
      </Link>

      <div className="mt-8 grid gap-12 md:grid-cols-2">
        {/* Fotos */}
        <GaleriaFicha fotos={c.fotoUrls} alt={c.nombre} pista={t("ampliar")} cerrar={t("cerrar")} />

        {/* Datos */}
        <div>
          <h1 className="font-display text-4xl leading-tight">{c.nombre}</h1>
          <p className="mt-3 text-texto-suave">
            {[c.tejedora && t("tejida_por", { tejedora: c.tejedora.nombre }), c.tejedora?.comunidad, v(c.etnia)]
              .filter(Boolean)
              .join(" · ")}
          </p>

          {c.descripcion && <p className="mt-6 text-lg">{c.descripcion}</p>}

          <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("ficha_tecnica")}</h2>
          <dl className="mt-3 divide-y divide-jagua/15 border-y border-jagua/15">
            {fichaTecnica
              .filter(([, valor]) => valor)
              .map(([etiqueta, valor]) => (
                <div key={etiqueta} className="flex justify-between gap-6 py-3">
                  <dt className="text-texto-suave">{etiqueta}</dt>
                  <dd className="text-right">{valor}</dd>
                </div>
              ))}
          </dl>

          <div className="mt-8">
            {c.estado === "vendida" ? (
              <p className="text-texto-suave">{t("vendida")}</p>
            ) : (
              <a href={`${WHATSAPP}?text=${mensaje}`} className="inline-block bg-tierra px-6 py-4 font-semibold text-arena">
                {t("me_interesa")}
              </a>
            )}
          </div>

          <p className="mt-8 text-sm text-texto-suave">{t("autenticidad")}</p>

          <h2 className="mt-10 text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("aprende")}</h2>
          <ul className="mt-3 space-y-2">
            {temas.map((tema) => (
              <li key={tema.href}>
                <Link href={tema.href} className="font-semibold text-tierra underline underline-offset-4">
                  {tema.texto} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
