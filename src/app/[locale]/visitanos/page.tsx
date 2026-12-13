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
  const t = await getTranslations({ locale, namespace: "visitanos" });
  return metadatosPagina(locale, "/visitanos", { titulo: t("meta_titulo"), descripcion: t("meta_texto") });
}

export default async function Visitanos({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("visitanos");
  const { visitanos } = contenidoPara(locale);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <h1 className="font-display text-4xl md:text-6xl leading-tight">{visitanos.titulo}</h1>
      <p className="mt-6 max-w-2xl text-lg text-texto-suave">{visitanos.texto}</p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <dl className="divide-y divide-jagua/15 border-y border-jagua/15">
          {visitanos.datos.map((d) => (
            <div key={d.dato} className="grid grid-cols-[7rem_1fr] gap-4 py-4">
              <dt className="font-semibold">{d.dato}</dt>
              <dd className="text-texto-suave">
                {d.dato === "WhatsApp" ? (
                  <a href="https://wa.me/50766590759" className="underline underline-offset-4 hover:text-tierra">
                    {d.texto}
                  </a>
                ) : (
                  d.texto
                )}
              </dd>
            </div>
          ))}
        </dl>

        <div>
          <iframe
            title={t("mapa_titulo")}
            src={visitanos.mapaUrl}
            className="h-80 w-full border-0 bg-tarjeta"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={visitanos.mapaEnlace} className="mt-3 inline-block text-sm font-semibold text-tierra underline underline-offset-4">
            {t("mapa_enlace")}
          </a>
        </div>
      </div>

      <div className="mt-16 bg-tarjeta p-8">
        <p className="text-lg">{visitanos.lejos}</p>
      </div>
    </main>
  );
}
