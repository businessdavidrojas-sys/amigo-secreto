import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { contenidoPara } from "@/content/contenido";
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
  const { temas } = contenidoPara(locale);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("antetitulo")}</p>
      <h1 className="mt-4 font-display text-4xl md:text-6xl">{t("titulo")}</h1>

      <ol className="mt-14 grid gap-6 md:grid-cols-2">
        {temas.map((tema, i) => (
          <li key={tema.slug} className="aparecer">
            <Link href={`/${locale}/descubre/${tema.slug}`} className="block h-full bg-tarjeta p-7 hover:bg-[#dfd0b2]">
              <span className="font-display text-4xl text-tierra">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-2 font-display text-2xl leading-snug">{tema.titulo}</h2>
              <p className="mt-3 text-texto-suave">{tema.bajada}</p>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
