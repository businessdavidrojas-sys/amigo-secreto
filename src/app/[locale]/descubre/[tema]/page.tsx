import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Lista from "@/components/Lista";
import { contenidoPara, temas } from "@/content/contenido";

// El título de la pestaña y de Google es el título del artículo.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; tema: string }>;
}): Promise<Metadata> {
  const { locale, tema: slug } = await params;
  const tema = contenidoPara(locale).temas.find((x) => x.slug === slug);
  return { title: tema ? `${tema.titulo} · Galería de Artes Indígenas` : "Galería de Artes Indígenas", description: tema?.bajada };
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
      <h1 className="mt-6 font-display text-5xl leading-tight">{tema.titulo}</h1>
      <p className="mt-6 text-xl text-texto-suave">{tema.bajada}</p>

      {tema.cifra && (
        <div className="mt-10 border-l-4 border-ocre bg-tarjeta p-7">
          <p className="font-display text-4xl text-tierra">{tema.cifra.valor}</p>
          <p className="mt-2">{tema.cifra.texto}</p>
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
        <p className="mt-12 bg-tarjeta p-6 text-[17px]">
          <strong className="font-semibold">{t("dato_curioso")}</strong> {tema.datoCurioso}
        </p>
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
