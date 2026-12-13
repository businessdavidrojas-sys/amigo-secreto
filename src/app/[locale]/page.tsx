import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TarjetaCanasta from "@/components/TarjetaCanasta";
import { contenidoPara } from "@/content/contenido";
import { canastasDestacadas } from "@/lib/canastas";
import { metadatosPagina } from "@/lib/sitio";

const WHATSAPP = "https://wa.me/50766590759";

// Artículos de Descubre que cuentan, en orden, cómo nace una canasta.
const PASOS = [
  "el-darien-de-donde-nace-cada-canasta",
  "de-palma-a-canasta",
  "como-se-teje-una-hosig-di",
  "las-mujeres-detras-de-cada-pieza",
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const sitio = await getTranslations({ locale, namespace: "sitio" });
  const t = await getTranslations({ locale, namespace: "inicio" });
  return metadatosPagina(locale, "", { titulo: sitio("nombre"), descripcion: t("texto") });
}

// El titular lleva en cursiva lo que va después de la coma.
function Titular({ texto }: { texto: string }) {
  const i = texto.indexOf(", ");
  if (i === -1) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i + 1)}{" "}
      <em className="italic text-ocre">{texto.slice(i + 2)}</em>
    </>
  );
}

export default async function Inicio({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("inicio");
  const d = await getTranslations("descubre");
  const destacadas = await canastasDestacadas(locale);
  const principal = destacadas.find((c) => c.fotoUrl);
  const { temas } = contenidoPara(locale);
  const pasos = PASOS.map((slug) => temas.find((x) => x.slug === slug)).filter((x) => x !== undefined);

  return (
    <main className="flex flex-1 flex-col">
      {/* Portada a todo el ancho */}
      <section className="relative isolate flex min-h-[80svh] items-end overflow-hidden bg-jagua text-arena">
        {principal?.fotoUrl ? (
          <Image
            src={principal.fotoUrl}
            alt={principal.nombre}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="-z-10 object-cover object-bottom md:object-center"
          />
        ) : (
          <div aria-hidden="true" className="patron absolute inset-0 -z-10" />
        )}
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-jagua via-jagua/65 to-jagua/10" />

        <div className="mx-auto w-full max-w-6xl px-6 pb-16 pt-40">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{t("antetitulo")}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.02] md:text-7xl lg:text-8xl">
            <Titular texto={t("titular")} />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-tarjeta">{t("texto")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/coleccion`} className="bg-ocre px-5 py-3.5 font-semibold text-jagua">
              {t("ver_coleccion")}
            </Link>
            <a href={WHATSAPP} className="border-[1.5px] border-arena px-5 py-3.5 font-semibold">
              {t("escribenos")}
            </a>
          </div>
        </div>
      </section>

      {/* Cifras */}
      <section className="bg-tierra py-16 text-arena">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 md:grid-cols-4">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="aparecer">
              <p className="font-display text-4xl text-ocre md:text-6xl">{t(`cifra${n}`)}</p>
              <p className="mt-3 text-[15px] text-tarjeta">{t(`cifra${n}_texto`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Piezas destacadas */}
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <h2 className="font-display text-4xl md:text-5xl">{t("piezas_titulo")}</h2>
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

      {/* Cómo nace una canasta: los artículos de Descubre en orden */}
      <section className="bg-tarjeta py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{d("antetitulo")}</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">{d("titulo")}</h2>
          <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {pasos.map((tema, i) => (
              <li key={tema.slug} className="aparecer border-t-2 border-tierra pt-5">
                <Link href={`/${locale}/descubre/${tema.slug}`} className="group block">
                  <span className="font-display text-5xl text-tierra">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-3 font-display text-xl leading-snug group-hover:text-tierra">{tema.titulo}</h3>
                  <p className="mt-3 text-[15px] text-texto-suave">{tema.bajada}</p>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cierre */}
      <div className="patron h-3" aria-hidden="true" />
      <section className="bg-jagua py-24 text-arena">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl md:text-5xl">{t("cierre_titulo")}</h2>
          <p className="mt-5 max-w-xl text-tarjeta">{t("cierre_texto")}</p>
          <a href={WHATSAPP} className="mt-8 inline-block bg-ocre px-5 py-3.5 font-semibold text-jagua">
            {t("escribenos")}
          </a>
        </div>
      </section>
    </main>
  );
}
