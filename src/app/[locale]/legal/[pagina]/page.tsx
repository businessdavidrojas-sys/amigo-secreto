import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ACTUALIZACION, PAGINAS_LEGALES, paginaLegal } from "@/content/legal";
import { metadatosPagina } from "@/lib/sitio";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) => PAGINAS_LEGALES.map((p) => ({ locale, pagina: p.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; pagina: string }>;
}): Promise<Metadata> {
  const { locale, pagina } = await params;
  const p = paginaLegal(pagina);
  if (!p) return {};
  return metadatosPagina(locale, `/legal/${p.slug}`, { titulo: p.titulo, descripcion: p.bajada });
}

// Lo que aún falta ([RELLENAR: …]) se muestra como «pendiente».
function Texto({ texto, pendiente, lang }: { texto: string; pendiente: string; lang?: string }) {
  const partes = texto.split(/(\[RELLENAR[^\]]*\])/);
  return (
    <>
      {partes.map((parte, i) =>
        parte.startsWith("[RELLENAR") ? (
          <span key={i} lang={lang} className="whitespace-nowrap border border-dashed border-jagua/40 px-1.5 text-[0.9em] italic text-texto-suave">
            {pendiente}
          </span>
        ) : (
          parte
        ),
      )}
    </>
  );
}

export default async function Legal({ params }: { params: Promise<{ locale: string; pagina: string }> }) {
  const { locale, pagina } = await params;
  setRequestLocale(locale);
  const p = paginaLegal(pagina);
  if (!p) notFound();
  const t = await getTranslations("legal");

  return (
    <main className="flex-1">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 pb-24 pt-16 md:grid-cols-[14rem_1fr]">
        {/* Las páginas legales, para pasar de una a otra. */}
        <nav aria-label={t("paginas")} className="md:sticky md:top-28 md:self-start">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("antetitulo")}</p>
          <ul className="mt-4 flex flex-wrap gap-2 md:flex-col md:gap-1">
            {PAGINAS_LEGALES.map((x) => (
              <li key={x.slug}>
                <Link
                  href={`/${locale}/legal/${x.slug}`}
                  aria-current={x.slug === p.slug ? "page" : undefined}
                  className={`block border px-3 py-2 text-sm md:border-0 md:border-l-2 md:py-1.5 ${
                    x.slug === p.slug ? "border-tierra font-semibold text-tierra" : "border-jagua/20 hover:text-tierra"
                  }`}
                >
                  {t(x.slug)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <article lang="es" className="max-w-3xl">
          {t("solo_es") && (
            <p lang={locale} className="mb-8 border-l-4 border-ocre bg-tarjeta p-4 text-sm">{t("solo_es")}</p>
          )}
          <h1 className="font-display text-4xl leading-tight md:text-5xl">{p.titulo}</h1>
          <p className="mt-4 text-lg text-texto-suave">{p.bajada}</p>
          <p className="mt-4 text-sm text-texto-suave">
            {t("actualizado")}: {ACTUALIZACION}
          </p>
          <p lang={locale} className="mt-6 border-l-4 border-ocre bg-tarjeta p-4 text-sm">{t("pendiente")}</p>

          {p.secciones.map((s) => (
            <section key={s.titulo} className="mt-12">
              <h2 className="font-display text-2xl md:text-3xl">{s.titulo}</h2>
              {s.parrafos?.map((x, i) => (
                <p key={i} className="mt-4 text-[17px] leading-relaxed">
                  <Texto texto={x} pendiente={t("dato_pendiente")} lang={locale} />
                </p>
              ))}
              {s.lista && (
                <ul className="mt-4 list-disc space-y-2 pl-6 text-[17px] leading-relaxed marker:text-tierra">
                  {s.lista.map((x, i) => (
                    <li key={i}>
                      <Texto texto={x} pendiente={t("dato_pendiente")} lang={locale} />
                    </li>
                  ))}
                </ul>
              )}
              {s.tabla && (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[36rem] border-collapse text-left text-[15px]">
                    <thead>
                      <tr className="border-b-2 border-jagua/30">
                        {s.tabla.cabecera.map((c) => (
                          <th key={c} scope="col" className="py-2 pr-4 font-semibold">{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.tabla.filas.map((fila, i) => (
                        <tr key={i} className="border-b border-jagua/15 align-top">
                          {fila.map((celda, j) => (
                            <td key={j} className="py-3 pr-4">
                              <Texto texto={celda} pendiente={t("dato_pendiente")} lang={locale} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.despues?.map((x, i) => (
                <p key={i} className="mt-4 text-[17px] leading-relaxed">
                  <Texto texto={x} pendiente={t("dato_pendiente")} lang={locale} />
                </p>
              ))}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
