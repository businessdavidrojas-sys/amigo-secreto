import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Lista from "@/components/Lista";
import { contenidoPara } from "@/content/contenido";
import { metadatosPagina } from "@/lib/sitio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nosotros" });
  return metadatosPagina(locale, "/nosotros", { titulo: t("meta_titulo"), descripcion: t("meta_texto") });
}

export default async function Nosotros({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nosotros");
  const { nosotros } = contenidoPara(locale);

  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 className="font-display text-4xl md:text-6xl leading-tight">{nosotros.titulo}</h1>
      <p className="mt-6 text-xl text-texto-suave">{nosotros.bajada}</p>

      <div className="mt-12 space-y-12">
        {nosotros.secciones.map((s) => (
          <section key={s.titulo}>
            <h2 className="font-display text-2xl">{s.titulo}</h2>
            {s.parrafos.map((p, i) => (
              <p key={i} className="mt-4 text-[17px] leading-relaxed">{p}</p>
            ))}
            {s.lista && <Lista items={s.lista} />}
          </section>
        ))}
      </div>

      <div className="mt-16">
        <Link href={`/${locale}/visitanos`} className="inline-block bg-tierra px-6 py-4 font-semibold text-arena">
          {t("boton")}
        </Link>
      </div>
    </main>
  );
}
