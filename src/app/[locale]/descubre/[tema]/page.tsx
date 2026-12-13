import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Lista from "@/components/Lista";
import { contenidoPara, temas } from "@/content/contenido";
import { metadatosPagina } from "@/lib/sitio";

// El título de la pestaña y de Google es el título del artículo.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tema: string }>;
}): Promise<Metadata> {
  const { locale, tema: slug } = await params;
  const tema = contenidoPara(locale).temas.find((x) => x.slug === slug);
  if (!tema) return { title: "Galería de Artes Indígenas" };
  return metadatosPagina(locale, `/descubre/${slug}`, {
    titulo: `${tema.titulo} · Galería de Artes Indígenas`,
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
  const tema = contenidoPara(locale).temas.find((x) => x.slug === slug);
  if (!tema) notFound();

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <Link href={`/${locale}/descubre`} className="text-sm font-semibold text-tierra">
        {t("volver")}
      </Link>
      <h1 className="mt-6 font-display text-4xl md:text-6xl leading-tight">{tema.titulo}</h1>
      <p className="mt-6 text-xl text-texto-suave">{tema.bajada}</p>

      {/* La cifra del artículo, en una banda a todo el ancho. */}
      {tema.cifra && (
        <div className="relative left-1/2 mt-12 w-screen -translate-x-1/2 bg-tierra py-14 text-arena">
          <div className="mx-auto max-w-3xl px-6">
            <p className="font-display text-5xl leading-none text-ocre md:text-7xl">{tema.cifra.valor}</p>
            <p className="mt-4 max-w-xl text-lg text-tarjeta">{tema.cifra.texto}</p>
          </div>
        </div>
      )}

      <div className="mt-12 space-y-12">
        {tema.secciones.map((s) => (
          <section key={s.titulo}>
            <h2 className="font-display text-2xl">{s.titulo}</h2>
            {s.parrafos.map((p, i) => (
              <p key={i} className="mt-4 text-[17px] leading-relaxed">{p}</p>
            ))}
            {s.lista && <Lista items={s.lista} />}
          </section>
        ))}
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
                  {fila.map((celda, i) => (
                    <td key={i} className="py-3 pr-4">{celda}</td>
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

      <div className="mt-14 flex flex-wrap gap-6">
        {tema.enlaces.map((e) => (
          <Link key={e.href} href={`/${locale}${e.href}`} className="font-semibold text-tierra underline underline-offset-4">
            {e.texto} →
          </Link>
        ))}
      </div>
    </main>
  );
}
