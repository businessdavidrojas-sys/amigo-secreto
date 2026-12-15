import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Compartir from "@/components/Compartir";
import GaleriaFicha from "@/components/GaleriaFicha";
import JsonLd from "@/components/JsonLd";
import TarjetaCanasta from "@/components/TarjetaCanasta";
import { TuCompraCorta } from "@/components/TuCompra";
import { contenidoPara } from "@/content/contenido";
import { canastaPorSlug, canastasColeccion, canastasSlugs } from "@/lib/canastas";
import { metadatosPagina, urlSitio } from "@/lib/sitio";

const WHATSAPP = "https://wa.me/50766590759";

// El título de la pestaña y de Google es el nombre de la canasta.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const c = await canastaPorSlug(slug, locale);
  if (!c) return { title: "Galería de Arte Indígena" };
  const t = await getTranslations({ locale, namespace: "ficha" });
  return metadatosPagina(locale, `/coleccion/${slug}`, {
    titulo: `${c.nombre} · ${t("meta_tipo")} · Galería de Arte Indígena`,
    // La descripción de la pieza si la tiene; si no, una armada con sus datos reales.
    descripcion:
      c.descripcion ??
      t("meta_texto", {
        nombre: c.nombre,
        diseno: c.diseno ?? "otro",
        etnia: c.etnia ?? "otra",
        medidas: c.altoCm && c.diametroCm ? t("meta_medidas", { alto: c.altoCm, diametro: c.diametroCm }) : "",
      }),
    imagen: c.fotoUrls[0],
  });
}

// Genera una ficha por cada canasta y por cada idioma al compilar.
export async function generateStaticParams() {
  const slugs = await canastasSlugs();
  // Con la colección vacía, Next pide al menos un resultado: uno de relleno que da 404.
  const lista = slugs.length > 0 ? slugs : ["_"];
  return routing.locales.flatMap((locale) => lista.map((slug) => ({ locale, slug })));
}

// Orden de los tintes en la lista "Los colores salen de la selva" de Descubre.
const TINTES: Record<string, number> = { jagua: 0, cocobolo: 1, achiote: 2 };

// Primera oración de un párrafo, para un resumen corto.
const primeraOracion = (texto: string) => {
  const i = texto.indexOf(". ");
  return i === -1 ? texto : texto.slice(0, i + 1);
};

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
  const m = await getTranslations("menu");
  const tarjeta = await getTranslations("tarjeta");
  const inicio = await getTranslations("inicio");
  const pie = await getTranslations("pie");
  const { temas, visitanos } = contenidoPara(locale);
  const tema = (s: string) => temas.find((x) => x.slug === s);

  const medidas = c.altoCm && c.diametroCm ? `${c.altoCm} × ${c.diametroCm} cm` : null;
  const mensaje = encodeURIComponent(t("mensaje", { nombre: c.nombre }));
  const enlaceCompra = c.estado === "vendida" ? WHATSAPP : `${WHATSAPP}?text=${mensaje}`;
  const textoCompra = c.estado === "vendida" ? inicio("escribenos") : t("me_interesa");

  const fichaTecnica: [string, string | null][] = [
    [t("pueblo"), c.etnia ? v(c.etnia) : t("pueblo_pregunta")],
    [t("medidas"), medidas],
    [t("puntada"), c.puntada ? v(c.puntada) : null],
    [t("diseno"), c.diseno ? v(c.diseno) : null],
    [t("tintes"), c.tintes.length ? c.tintes.map((x) => (v.has(x) ? v(x) : x)).join(", ") : null],
    [t("fibras"), t("fibras_valor")],
  ];

  // "Cómo se hizo esta pieza": la historia de su puntada, tintes, fibra y pueblo,
  // con los textos de Descubre.
  const teje = tema("como-se-teje-una-hosig-di");
  const palma = tema("de-palma-a-canasta");
  const pueblos = tema("wounaan-y-embera");
  const colores = palma?.secciones.flatMap((s) => s.lista ?? []) ?? [];
  const puntadas = teje?.secciones.flatMap((s) => s.lista ?? []) ?? [];
  const historias: { etiqueta: string; texto: string; href: string; enlace: string }[] = [];
  if (c.puntada && teje) {
    const p = puntadas[c.puntada === "peine" ? 0 : 1];
    if (p) historias.push({ etiqueta: `${t("puntada")} · ${v(c.puntada)}`, texto: `${p.lead ?? ""} ${p.texto}`.trim(), href: teje.slug, enlace: teje.titulo });
  }
  for (const tinte of c.tintes) {
    const item = colores[TINTES[tinte] ?? -1];
    if (item && palma) historias.push({ etiqueta: `${t("tintes")} · ${v.has(tinte) ? v(tinte) : tinte}`, texto: `${item.lead ?? ""} ${item.texto}`.trim(), href: palma.slug, enlace: palma.titulo });
  }
  if (palma?.secciones[0]) {
    historias.push({ etiqueta: `${t("fibras")} · ${t("fibras_valor")}`, texto: primeraOracion(palma.secciones[0].parrafos[0]), href: palma.slug, enlace: palma.titulo });
  }
  if (pueblos && c.etnia) historias.push({ etiqueta: v(c.etnia), texto: pueblos.bajada, href: pueblos.slug, enlace: pueblos.titulo });

  // Piezas relacionadas: primero del mismo pueblo, luego del resto.
  const mismas = await canastasColeccion(locale, { etnia: c.etnia ?? undefined });
  const todas = await canastasColeccion(locale, {});
  const relacionadas = [...mismas, ...todas]
    .filter((x, i, arr) => x.slug !== c.slug && arr.findIndex((y) => y.slug === x.slug) === i)
    .slice(0, 3);

  // Garantías junto al botón, con textos ya publicados en el sitio.
  const garantias = [t("autenticidad"), visitanos.datos[5]?.texto, visitanos.datos[6]?.texto, pie("nota")].filter(Boolean) as string[];

  // Ruta de navegación, también para buscadores.
  const base = urlSitio();
  const migas = [
    { nombre: m("coleccion"), href: `/${locale}/coleccion` },
    ...(c.etnia ? [{ nombre: v(c.etnia), href: `/${locale}/coleccion?etnia=${c.etnia}` }] : []),
    { nombre: c.nombre, href: `/${locale}/coleccion/${c.slug}` },
  ];
  const datosEstructurados = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: migas.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.nombre, item: `${base}${x.href}` })),
  };

  return (
    <main data-ficha className="flex flex-1 flex-col">
      <JsonLd datos={datosEstructurados} />

      <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8">
        <nav aria-label={t("ruta")} className="text-sm">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-texto-suave">
            {migas.map((x, i) => (
              <li key={x.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < migas.length - 1 ? (
                  <Link href={x.href} className="font-semibold text-tierra hover:underline">
                    {x.nombre}
                  </Link>
                ) : (
                  <span aria-current="page" className="line-clamp-1">{x.nombre}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-12">
          {/* Fotos */}
          <GaleriaFicha fotos={c.fotoUrls} alt={c.nombre} pista={t("ampliar")} cerrar={t("cerrar")} />

          {/* Datos: fijos en escritorio mientras se miran las fotos */}
          <div className="md:sticky md:top-24 md:self-start">
            <span
              className={`inline-block px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest ${
                c.estado === "disponible" ? "bg-tierra text-arena" : c.estado === "vendida" ? "bg-jagua text-arena" : "bg-ocre text-jagua"
              }`}
            >
              {tarjeta(c.estado)}
            </span>
            <h1 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{c.nombre}</h1>
            <p className="mt-3 text-texto-suave">
              {[c.tejedora && t("tejida_por", { tejedora: c.tejedora.nombre }), c.tejedora?.comunidad, c.etnia && v(c.etnia)]
                .filter(Boolean)
                .join(" · ")}
            </p>

            {c.descripcion && <p className="mt-6 text-lg">{c.descripcion}</p>}

            <h2 className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("ficha_tecnica")}</h2>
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

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={enlaceCompra} className="inline-block bg-tierra px-6 py-4 font-semibold text-arena transition-transform hover:-translate-y-0.5">
                {textoCompra}
              </a>
              <Compartir titulo={c.nombre} texto={t("compartir")} copiado={t("copiado")} />
            </div>
            {c.estado === "vendida" && <p className="mt-4 text-texto-suave">{t("vendida")}</p>}

            <ul className="mt-8 space-y-3 text-sm text-texto-suave">
              {garantias.map((g) => (
                <li key={g} className="flex gap-3">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-tierra" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                  {g}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <TuCompraCorta locale={locale} />
            </div>
          </div>
        </div>
      </div>

      {/* Cómo se hizo esta pieza */}
      {historias.length > 0 && (
        <section className="bg-tarjeta py-20">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-display text-3xl md:text-5xl">{t("como_se_hizo")}</h2>
            <ul
              className={`-mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 md:scroll-px-0 gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 ${
                historias.length % 3 === 0 ? "lg:grid-cols-3" : historias.length >= 4 ? "lg:grid-cols-4" : ""
              }`}
            >
              {historias.map((h) => (
                <li key={h.etiqueta} className="aparecer w-[80%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                  <Link href={`/${locale}/descubre/${h.href}`} className="group flex h-full flex-col border-t-2 border-tierra bg-arena p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{h.etiqueta}</p>
                    <p className="mt-4 flex-1 text-[15px] leading-relaxed">{h.texto}</p>
                    <p className="mt-6 font-display text-lg leading-snug group-hover:text-tierra">
                      {h.enlace} <span aria-hidden="true">→</span>
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Piezas relacionadas */}
      {relacionadas.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl md:text-5xl">{t("relacionadas")}</h2>
            <Link href={`/${locale}/coleccion`} className="font-semibold text-tierra hover:underline">
              {inicio("ver_toda")}
            </Link>
          </div>
          <div className="-mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 md:scroll-px-0 gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {relacionadas.map((x) => (
              <div key={x.slug} className="w-[70%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                <TarjetaCanasta datos={x} locale={locale} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Barra de compra fija en el celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-jagua/15 bg-arena/95 px-4 py-3 backdrop-blur md:hidden">
        <p className="min-w-0 flex-1 truncate font-display text-lg">{c.nombre}</p>
        <a href={enlaceCompra} className="shrink-0 bg-tierra px-4 py-3 text-sm font-semibold text-arena">
          {textoCompra}
        </a>
      </div>
    </main>
  );
}
