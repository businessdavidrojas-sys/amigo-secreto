import Image from "next/image";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TarjetaCanasta from "@/components/TarjetaCanasta";
import { canastasDestacadas } from "@/lib/canastas";

const WHATSAPP = "https://wa.me/50766590759";

export default async function Inicio({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("inicio");
  const destacadas = await canastasDestacadas(locale);
  const principal = destacadas.find((c) => c.fotoUrl);

  return (
    <main className="flex flex-1 flex-col">
      {/* Portada */}
      <section className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">
            {t("antetitulo")}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.04] md:text-6xl">
            {t("titular")}
          </h1>
          <p className="mt-6 max-w-md text-lg text-texto-suave">{t("texto")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/${locale}/coleccion`}
              className="bg-tierra px-5 py-3.5 font-semibold text-arena"
            >
              {t("ver_coleccion")}
            </Link>
            <a
              href={WHATSAPP}
              className="border-[1.5px] border-jagua px-5 py-3.5 font-semibold"
            >
              {t("escribenos")}
            </a>
          </div>
        </div>
        <div className="patron relative aspect-[4/5]">
          {principal?.fotoUrl && (
            <Image
              src={principal.fotoUrl}
              alt={principal.nombre}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          )}
        </div>
      </section>

      {/* Cifras */}
      <section className="bg-tierra py-16 text-arena">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n}>
              <p className="font-display text-4xl text-ocre md:text-5xl">{t(`cifra${n}`)}</p>
              <p className="mt-3 text-[15px] text-tarjeta">{t(`cifra${n}_texto`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Piezas destacadas */}
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl">{t("piezas_titulo")}</h2>
        {destacadas.length === 0 ? (
          <p className="mt-8 text-texto-suave">{t("sin_piezas")}</p>
        ) : (
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {destacadas.slice(0, 3).map((c) => (
              <TarjetaCanasta key={c.slug} datos={c} locale={locale} />
            ))}
          </div>
        )}
        <Link href={`/${locale}/coleccion`} className="mt-10 inline-block font-semibold text-tierra">
          {t("ver_toda")}
        </Link>
      </section>

      {/* Cierre */}
      <div className="patron h-3" aria-hidden="true" />
      <section className="bg-jagua py-24 text-arena">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl">{t("cierre_titulo")}</h2>
          <p className="mt-5 max-w-xl text-tarjeta">{t("cierre_texto")}</p>
          <a href={WHATSAPP} className="mt-8 inline-block bg-ocre px-5 py-3.5 font-semibold text-jagua">
            {t("escribenos")}
          </a>
        </div>
      </section>
    </main>
  );
}
