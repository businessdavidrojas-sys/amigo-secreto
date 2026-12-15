import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Compartir from "@/components/Compartir";
import JsonLd from "@/components/JsonLd";
import Lista from "@/components/Lista";
import TarjetaCanasta from "@/components/TarjetaCanasta";
import { contenidoPara, temas } from "@/content/contenido";
import { canastasColeccion } from "@/lib/canastas";
import { etniaDeEnlaces, grupoDe, idSeccion, minutosLectura } from "@/lib/descubre";
import { metadatosPagina, urlSitio } from "@/lib/sitio";

// El título de la pestaña y de Google es el título del artículo.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tema: string }>;
}): Promise<Metadata> {
  const { locale, tema: slug } = await params;
  const tema = contenidoPara(locale).temas.find((x) => x.slug === slug);
  if (!tema) return { title: "Galería de Arte Indígena" };
  return metadatosPagina(locale, `/descubre/${slug}`, {
    titulo: `${tema.titulo} · Galería de Arte Indígena`,
    descripcion: tema.bajada,
  });
}

// Un artículo por cada tema y por idioma, generados al compilar.
export function generateStaticParams() {
  return routing.locales.flatMap((locale) => temas.map((t) => ({ locale, tema: t.slug })));
}

export default async function Tema({ params }: { params: Promise<{ locale: string; tema: string }> }) {
  const { locale, tema: slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("descubre");
  const ficha = await getTranslations("ficha");
  const inicio = await getTranslations("inicio");
  const lista = contenidoPara(locale).temas;
  const i = lista.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const tema = lista[i];
  const anterior = lista[i - 1];
  const siguiente = lista[i + 1];
  const grupo = grupoDe(slug);
  // Fotos propias de la galería que acompañan a un artículo.
  const foto = slug === "como-se-teje-una-hosig-di" ? { src: "/descubre/tejido-en-proceso.webp", alt: "alt_tejido" as const } : undefined;

  // Piezas para seguir después de leer: del pueblo del artículo si lo tiene.
  const piezas = (await canastasColeccion(locale, { etnia: etniaDeEnlaces(tema) })).slice(0, 3);

  const indice = tema.secciones.map((s) => ({ id: idSeccion(s.titulo), titulo: s.titulo }));
  const enlacesIndice = (
    <ol className="space-y-3 text-[15px]">
      {indice.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="text-texto-suave hover:text-tierra hover:underline">
            {s.titulo}
          </a>
        </li>
      ))}
    </ol>
  );

  // El artículo para buscadores (schema.org). Sin fecha: no consta cuándo se publicó.
  const base = urlSitio();
  const articulo = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: tema.titulo,
    description: tema.bajada,
    inLanguage: locale,
    image: [`${base}${foto?.src ?? `/og-${locale === "en" ? "en" : "es"}.jpg`}`],
    mainEntityOfPage: `${base}/${locale}/descubre/${tema.slug}`,
    author: { "@type": "Organization", name: "Galería de Arte Indígena", url: `${base}/${locale}` },
    publisher: { "@type": "Organization", name: "Galería de Arte Indígena", url: `${base}/${locale}` },
  };

  return (
    <main className="flex-1">
      <JsonLd datos={articulo} />
      {/* Barra de lectura: avanza con la página, solo con CSS. */}
      <div aria-hidden="true" className="barra-lectura fixed inset-x-0 top-0 z-40 h-1 origin-left bg-ocre" />

      <header className="mx-auto w-full max-w-6xl px-6 pb-12 pt-12">
        <nav aria-label={ficha("ruta")} className="text-sm">
          <Link href={`/${locale}/descubre`} className="font-semibold text-tierra hover:underline">
            {t("antetitulo")}
          </Link>
          {grupo && (
            <>
              <span aria-hidden="true" className="mx-2 text-texto-suave">/</span>
              <span className="text-texto-suave">{t(grupo.clave)}</span>
            </>
          )}
        </nav>
        <p className="mt-8 text-sm text-texto-suave">
          {t("articulo_n", { n: i + 1, total: lista.length })} · {t("lectura", { n: minutosLectura(tema) })}
        </p>
        <h1 className="mt-3 max-w-4xl font-display text-4xl leading-tight md:text-6xl">{tema.titulo}</h1>
        <p className="mt-6 max-w-3xl text-xl text-texto-suave">{tema.bajada}</p>
        <div className="mt-6">
          <Compartir titulo={tema.titulo} texto={ficha("compartir")} copiado={ficha("copiado")} />
        </div>
      </header>

      {/* La cifra del artículo, en una banda a todo el ancho. */}
      {tema.cifra && (
        <div className="bg-tierra py-14 text-arena">
          <div className={`mx-auto max-w-6xl px-6 ${foto ? "grid items-center gap-10 md:grid-cols-2" : ""}`}>
            <div>
              <p className="font-display text-5xl leading-none text-ocre md:text-7xl">{tema.cifra.valor}</p>
              <p className="mt-4 max-w-xl text-lg text-tarjeta">{tema.cifra.texto}</p>
            </div>
            {foto && (
              <div className="relative aspect-square w-full overflow-hidden">
                <Image src={foto.src} alt={t(foto.alt)} fill sizes="(min-width: 768px) 560px, 100vw" className="object-cover" />
              </div>
            )}
          </div>
        </div>
      )}

      <div className={`mx-auto grid w-full max-w-6xl gap-10 px-6 pb-14 ${tema.cifra ? "pt-14" : "pt-0"} lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16`}>
        {/* Índice: desplegable en el celular, fijo al costado en pantallas grandes. */}
        {indice.length > 1 && (
          <aside>
            <details className="border border-jagua/20 bg-tarjeta/60 p-5 lg:hidden">
              <summary className="cursor-pointer font-semibold">{t("indice")}</summary>
              <div className="mt-4">{enlacesIndice}</div>
            </details>
            <nav aria-label={t("indice")} className="hidden lg:sticky lg:top-28 lg:block">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("indice")}</p>
              <div className="border-l border-jagua/20 pl-5">{enlacesIndice}</div>
            </nav>
          </aside>
        )}

        <article className="max-w-3xl lg:col-start-2">
          <div className="space-y-12">
            {tema.secciones.map((s, k) => {
              // En el artículo de las tejedoras, "Lo que significa tu compra" cierra destacado.
              const destacada = slug === "las-mujeres-detras-de-cada-pieza" && k === tema.secciones.length - 1;
              return (
                <section
                  key={s.titulo}
                  id={idSeccion(s.titulo)}
                  className={`scroll-mt-28 ${destacada ? "bg-ocre p-8 text-jagua md:p-10" : ""}`}
                >
                  <h2 className={destacada ? "text-xs font-semibold uppercase tracking-[0.14em]" : "font-display text-2xl md:text-3xl"}>
                    {s.titulo}
                  </h2>
                  {s.parrafos.map((p, j) => (
                    <p key={j} className={destacada ? "mt-4 font-display text-2xl leading-snug md:text-3xl" : "mt-4 text-[17px] leading-relaxed"}>
                      {p}
                    </p>
                  ))}
                  {s.lista && <Lista items={s.lista} />}
                </section>
              );
            })}
          </div>

          {tema.tabla && (
            <div className="mt-12 overflow-x-auto">
              <table className="w-full border-collapse text-left text-[15px]">
                <thead>
                  <tr className="border-b border-jagua/40">
                    {tema.tabla.encabezados.map((h) => (
                      <th key={h} className="py-3 pr-4 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tema.tabla.filas.map((fila) => (
                    <tr key={fila[0]} className="border-b border-jagua/15 align-top">
                      {fila.map((celda, j) => (
                        <td key={j} className="py-3 pr-4">{celda}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {tema.datoCurioso && (
            <aside className="aparecer mt-12 border-l-4 border-ocre bg-jagua p-7 text-arena">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{t("dato_curioso")}</p>
              <p className="mt-3 text-[17px] leading-relaxed">{tema.datoCurioso}</p>
            </aside>
          )}

          <div className="mt-14 flex flex-wrap gap-x-6 gap-y-3">
            {tema.enlaces.map((e) => (
              <Link key={e.href + e.texto} href={`/${locale}${e.href}`} className="font-semibold text-tierra underline underline-offset-4">
                {e.texto} →
              </Link>
            ))}
          </div>
        </article>
      </div>

      {/* Seguir leyendo: artículo anterior y siguiente. */}
      <nav aria-label={t("antetitulo")} className="border-y border-jagua/15">
        <div className="mx-auto grid max-w-6xl md:grid-cols-2">
          {anterior ? (
            <Link href={`/${locale}/descubre/${anterior.slug}`} className="group block px-6 py-10 hover:bg-tarjeta">
              <span className="text-sm text-texto-suave">← {t("anterior")}</span>
              <span className="mt-2 block font-display text-xl leading-snug group-hover:underline md:text-2xl">{anterior.titulo}</span>
            </Link>
          ) : (
            <span className="hidden md:block" />
          )}
          {siguiente && (
            <Link
              href={`/${locale}/descubre/${siguiente.slug}`}
              className="group block border-t border-jagua/15 px-6 py-10 hover:bg-tarjeta md:border-l md:border-t-0 md:text-right"
            >
              <span className="text-sm text-texto-suave">{t("siguiente")} →</span>
              <span className="mt-2 block font-display text-xl leading-snug group-hover:underline md:text-2xl">{siguiente.titulo}</span>
            </Link>
          )}
        </div>
      </nav>

      {/* De la lectura a las piezas. */}
      {piezas.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl md:text-5xl">{t("piezas")}</h2>
            <Link href={`/${locale}/coleccion`} className="font-semibold text-tierra hover:underline">
              {inicio("ver_toda")}
            </Link>
          </div>
          <div className="-mx-6 mt-10 flex snap-x snap-mandatory scroll-px-6 md:scroll-px-0 gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0">
            {piezas.map((x) => (
              <div key={x.slug} className="w-[70%] shrink-0 snap-start sm:w-[45%] md:w-auto">
                <TarjetaCanasta datos={x} locale={locale} />
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
