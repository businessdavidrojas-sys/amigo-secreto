import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { contenidoPara, type Tema } from "@/content/contenido";
import { GRUPOS, minutosLectura } from "@/lib/descubre";
import { metadatosPagina } from "@/lib/sitio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "descubre" });
  return metadatosPagina(locale, "/descubre", { titulo: t("meta_titulo"), descripcion: t("meta_texto") });
}

export default async function Descubre({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("descubre");
  const inicio = await getTranslations("inicio");
  const { temas } = contenidoPara(locale);
  const numero = (slug: string) => String(temas.findIndex((x) => x.slug === slug) + 1).padStart(2, "0");
  const [primero] = temas;

  return (
    <main className="flex-1">
      <header className="mx-auto w-full max-w-6xl px-6 pb-12 pt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("antetitulo")}</p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl md:text-6xl">{t("titulo")}</h1>
      </header>

      {/* Para empezar: el primer artículo, en grande, con su cifra. */}
      <section aria-labelledby="para-empezar" className="mx-auto w-full max-w-6xl px-6">
        <h2 id="para-empezar" className="sr-only">{t("para_empezar")}</h2>
        <Link
          href={`/${locale}/descubre/${primero.slug}`}
          className="group grid overflow-hidden bg-jagua text-arena md:grid-cols-[1.4fr_1fr]"
        >
          <div className="p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">
              {t("para_empezar")} · {t("lectura", { n: minutosLectura(primero) })}
            </p>
            <p className="mt-6 font-display text-3xl leading-tight group-hover:underline group-hover:decoration-ocre group-hover:underline-offset-8 md:text-5xl">
              {primero.titulo}
            </p>
            <p className="mt-5 max-w-xl text-lg text-tarjeta">{primero.bajada}</p>
            <p className="mt-8 font-semibold text-ocre">{t("leer")}</p>
          </div>
          {primero.cifra && (
            <div className="patron flex flex-col justify-end p-8 md:p-12">
              <div className="bg-jagua/85 p-6">
                <p className="font-display text-4xl leading-none text-ocre md:text-5xl">{primero.cifra.valor}</p>
                <p className="mt-3 text-tarjeta">{primero.cifra.texto}</p>
              </div>
            </div>
          )}
        </Link>
      </section>

      {/* El resto, agrupado por tema. */}
      <div className="mx-auto w-full max-w-6xl space-y-16 px-6 py-20">
        {GRUPOS.map((g) => {
          const lista = g.slugs
            .map((s) => temas.find((x) => x.slug === s))
            .filter((x): x is Tema => Boolean(x));
          return (
            <section key={g.clave} aria-labelledby={g.clave}>
              <h2 id={g.clave} className="border-b border-jagua/20 pb-3 font-display text-2xl md:text-3xl">
                {t(g.clave)}
              </h2>
              <ol className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {lista.map((tema) => (
                  <li key={tema.slug} className="aparecer">
                    <Link
                      href={`/${locale}/descubre/${tema.slug}`}
                      className="group flex h-full flex-col bg-tarjeta p-7 transition-colors hover:bg-[#dfd0b2]"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-display text-3xl text-tierra">{numero(tema.slug)}</span>
                        <span className="text-sm text-texto-suave">{t("lectura", { n: minutosLectura(tema) })}</span>
                      </div>
                      <h3 className="mt-3 font-display text-2xl leading-snug group-hover:underline group-hover:underline-offset-4">
                        {tema.titulo}
                      </h3>
                      <p className="mt-3 text-texto-suave">{tema.bajada}</p>
                      {tema.cifra && (
                        <p className="mt-auto border-t border-jagua/15 pt-4 text-sm">
                          <span className="font-display text-lg text-tierra">{tema.cifra.valor}</span>{" "}
                          <span className="text-texto-suave">{tema.cifra.texto}</span>
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>

      {/* Cierre: de la lectura a las piezas. */}
      <section className="bg-tierra text-arena">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl">{inicio("cierre_titulo")}</h2>
            <p className="mt-4 text-lg text-tarjeta">{inicio("cierre_texto")}</p>
          </div>
          <Link href={`/${locale}/coleccion`} className="shrink-0 bg-arena px-6 py-3 font-semibold text-jagua hover:bg-tarjeta">
            {inicio("ver_toda")}
          </Link>
        </div>
      </section>
    </main>
  );
}
