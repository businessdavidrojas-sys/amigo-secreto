import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TarjetaCanasta from "@/components/TarjetaCanasta";
import TuCompra from "@/components/TuCompra";
import { contenidoPara } from "@/content/contenido";
import { canastasColeccion, canastasDestacadas, type FiltrosColeccion } from "@/lib/canastas";
import { metadatosPagina } from "@/lib/sitio";

const WHATSAPP = "https://wa.me/50766590759";

// Artículos de Descubre que cuentan, en orden, cómo nace una canasta.
const PASOS = [
  "el-darien-de-donde-nace-cada-canasta",
  "de-palma-a-canasta",
  "como-se-teje-una-hosig-di",
  "las-mujeres-detras-de-cada-pieza",
];

// Tira que se desliza con el dedo en el celular y es cuadrícula en escritorio.
const TIRA = "-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0";
const TIRA_ITEM = "w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto";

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
  const c = await getTranslations("coleccion");
  const d = await getTranslations("descubre");
  const m = await getTranslations("menu");
  const destacadas = await canastasDestacadas(locale);
  const principal = destacadas.find((x) => x.fotoUrl);
  const { temas, nosotros } = contenidoPara(locale);
  const pasos = PASOS.map((slug) => temas.find((x) => x.slug === slug)).filter((x) => x !== undefined);
  const respaldo = temas.find((x) => x.slug === "las-mejores-canastas-del-mundo");
  const primerViaje = nosotros.secciones[1];
  const libro = nosotros.secciones[3];

  // Entradas a la colección por pueblo y por estilo, con piezas reales.
  const entradas: { texto: string; filtros: FiltrosColeccion; consulta: string }[] = [
    { texto: c("wounaan"), filtros: { etnia: "wounaan" }, consulta: "etnia=wounaan" },
    { texto: c("embera"), filtros: { etnia: "embera" }, consulta: "etnia=embera" },
    { texto: c("geometricas"), filtros: { diseno: "geometrico" }, consulta: "diseno=geometrico" },
    { texto: c("figurativas"), filtros: { diseno: "figurativo" }, consulta: "diseno=figurativo" },
  ];
  const puertas = (
    await Promise.all(
      entradas.map(async (e) => {
        const piezas = await canastasColeccion(locale, e.filtros);
        return { ...e, n: piezas.length, foto: piezas.find((p) => p.fotoUrl)?.fotoUrl ?? null };
      }),
    )
  ).filter((p) => p.n > 0);

  return (
    <main className="flex flex-1 flex-col">
      {/* 1. Portada a todo el ancho */}
      <section className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden bg-jagua text-arena">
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

        <div className="mx-auto w-full max-w-6xl px-6 pb-12 pt-40">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{t("antetitulo")}</p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl leading-[1.02] md:text-7xl lg:text-8xl">
            <Titular texto={t("titular")} />
          </h1>
          <p className="mt-6 max-w-xl text-lg text-tarjeta">{t("texto")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/${locale}/coleccion`} className="bg-ocre px-5 py-3.5 font-semibold text-jagua transition-transform hover:-translate-y-0.5">
              {t("ver_coleccion")}
            </Link>
            <a href={WHATSAPP} className="border-[1.5px] border-arena px-5 py-3.5 font-semibold transition-colors hover:bg-arena hover:text-jagua">
              {t("escribenos")}
            </a>
          </div>
          <a href="#historia" className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-tarjeta hover:text-ocre">
            {t("bajar")}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="invita-bajar h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </a>
        </div>
      </section>

      {/* 2. Cifras */}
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

      {/* 3. Entrar a la colección por pueblo o por estilo */}
      {puertas.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-6 pt-24">
          <h2 className="font-display text-4xl md:text-5xl">{c("titulo")}</h2>
          <p className="mt-4 max-w-2xl text-lg text-texto-suave">{c("texto")}</p>
          <ul className={`mt-10 ${TIRA} md:grid-cols-4`}>
            {puertas.map((p) => (
              <li key={p.consulta} className={`aparecer ${TIRA_ITEM}`}>
                <Link
                  href={`/${locale}/coleccion?${p.consulta}`}
                  className="group relative isolate flex aspect-[3/4] items-end overflow-hidden bg-jagua p-5 text-arena"
                >
                  {p.foto ? (
                    <Image
                      src={p.foto}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 25vw, (min-width: 640px) 45vw, 78vw"
                      className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div aria-hidden="true" className="patron absolute inset-0 -z-10" />
                  )}
                  <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-jagua/90 via-jagua/20 to-transparent" />
                  <div>
                    <p className="font-display text-3xl">{p.texto}</p>
                    <p className="mt-1 text-sm text-tarjeta">
                      {t("n_piezas", { n: p.n })} <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 4. Piezas destacadas */}
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl md:text-5xl">{t("piezas_titulo")}</h2>
          <Link href={`/${locale}/coleccion`} className="font-semibold text-tierra hover:underline">
            {t("ver_toda")}
          </Link>
        </div>
        {destacadas.length === 0 ? (
          <p className="mt-8 text-texto-suave">{t("sin_piezas")}</p>
        ) : (
          <div className={`mt-10 ${TIRA} md:grid-cols-3`}>
            {destacadas.slice(0, 3).map((x) => (
              <div key={x.slug} className={TIRA_ITEM}>
                <TarjetaCanasta datos={x} locale={locale} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 4b. Lo que significa tu compra */}
      <TuCompra locale={locale} />

      {/* 5. Nuestra historia, en corto */}
      <section id="historia" className="scroll-mt-20 bg-jagua py-24 text-arena">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:gap-16">
          <div className="aparecer">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{m("nosotros")}</p>
            <h2 className="mt-3 font-display text-4xl leading-tight md:text-5xl">{nosotros.titulo}</h2>
            <p className="mt-6 text-lg text-tarjeta">{nosotros.bajada}</p>
            <Link href={`/${locale}/nosotros`} className="mt-8 inline-block border-[1.5px] border-arena px-5 py-3.5 font-semibold transition-colors hover:bg-arena hover:text-jagua">
              {t("historia_enlace")}
            </Link>
          </div>
          {primerViaje && (
            <figure className="aparecer border-l-4 border-ocre pl-6 md:pl-10">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{primerViaje.titulo}</p>
              <blockquote className="mt-4 font-display text-2xl italic leading-snug md:text-3xl">
                {primerViaje.parrafos[0]}
              </blockquote>
            </figure>
          )}
        </div>
      </section>

      {/* 6. Cómo nace una canasta: los artículos de Descubre en orden */}
      <section className="bg-tarjeta py-24">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{d("antetitulo")}</p>
          <h2 className="mt-3 font-display text-4xl md:text-5xl">{d("titulo")}</h2>
          <ol className={`mt-12 ${TIRA} md:grid-cols-4 md:gap-10`}>
            {pasos.map((tema, i) => (
              <li key={tema.slug} className={`aparecer border-t-2 border-tierra pt-5 ${TIRA_ITEM}`}>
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

      {/* 7. Respaldo: la opinión de un experto y el libro */}
      {respaldo?.cifra && (
        <section className="mx-auto w-full max-w-6xl px-6 py-24">
          <div className="grid gap-12 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div className="aparecer">
              <p className="font-display text-7xl leading-none text-tierra md:text-9xl">{respaldo.cifra.valor}</p>
              <p className="mt-5 max-w-md text-xl">{respaldo.cifra.texto}</p>
              <Link
                href={`/${locale}/descubre/${respaldo.slug}`}
                className="mt-6 inline-block font-semibold text-tierra underline underline-offset-4"
              >
                {respaldo.titulo} →
              </Link>
            </div>
            {libro && (
              <div className="aparecer bg-tarjeta p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{libro.titulo}</p>
                <p className="mt-4 text-[17px] leading-relaxed">{libro.parrafos[0]}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. Cierre */}
      <div className="patron h-3" aria-hidden="true" />
      <section className="bg-jagua py-24 text-arena">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl md:text-5xl">{t("cierre_titulo")}</h2>
          <p className="mt-5 max-w-xl text-tarjeta">{t("cierre_texto")}</p>
          <a href={WHATSAPP} className="mt-8 inline-block bg-ocre px-5 py-3.5 font-semibold text-jagua transition-transform hover:-translate-y-0.5">
            {t("escribenos")}
          </a>
        </div>
      </section>
    </main>
  );
}
