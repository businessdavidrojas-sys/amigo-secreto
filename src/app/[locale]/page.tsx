import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Carrusel from "@/components/Carrusel";
import DesplazamientoPortada from "@/components/DesplazamientoPortada";
import Diferido from "@/components/Diferido";
import JsonLd from "@/components/JsonLd";
import TarjetaCanasta, { TONOS } from "@/components/TarjetaCanasta";
import TuCompra from "@/components/TuCompra";
import { recorteAlto, recorteDe } from "@/lib/recortes";
import { contenidoPara } from "@/content/contenido";
import { canastasColeccion, canastasDestacadas, type FiltrosColeccion } from "@/lib/canastas";
import { datosGaleria, datosSitio, metadatosPagina } from "@/lib/sitio";

const WHATSAPP = "https://wa.me/50766590759";

// Artículos de Descubre que cuentan, en orden, cómo nace una canasta.
const PASOS = [
  "el-darien-de-donde-nace-cada-canasta",
  "de-palma-a-canasta",
  "como-se-teje-una-hosig-di",
  "las-mujeres-detras-de-cada-pieza",
];

// Tira que se desliza con el dedo en el celular y es cuadrícula en escritorio.
// Fotos del local para el recorrido, en el orden de una visita: la puerta, el pasillo y adentro.
const RECORRIDO = [
  { src: "fachada", clave: "fachada", vertical: false },
  { src: "pasillo", clave: "pasillo", vertical: true },
  { src: "vitrina", clave: "vitrina", vertical: false },
  { src: "estanteria", clave: "estanteria", vertical: false },
  { src: "mascaras-pared", clave: "mascaras_pared", vertical: false },
  { src: "mascaras-interior", clave: "mascaras_interior", vertical: true },
];

// Canastas de estudio, recortadas, que se turnan en la portada.
const PORTADA = ["mariposas", "conica-amarillo-y-rojo", "zigzag-rojo-y-amarillo", "plana-negro-crema-y-vino"];
// Dónde está cada canasta dentro de su sala ambientada, en % de la foto
// (izquierda, arriba, ancho, alto), para encuadrarla en el celular, y de qué
// lado va el texto para no taparla.
const ESCENA: Record<string, { caja: [number, number, number, number]; lado: "izquierda" | "derecha" }> = {
  mariposas: { caja: [26.7, 37.5, 13.6, 37.5], lado: "derecha" },
  "conica-amarillo-y-rojo": { caja: [37, 40.7, 12.7, 36.8], lado: "derecha" },
  "zigzag-rojo-y-amarillo": { caja: [20.5, 50, 13.2, 20.7], lado: "derecha" },
  "plana-negro-crema-y-vino": { caja: [62.8, 51.5, 22.2, 19], lado: "izquierda" },
};

const TIRA = "-mx-6 flex snap-x snap-mandatory scroll-px-6 md:scroll-px-0 gap-5 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:overflow-visible md:px-0 md:pb-0";
const TIRA_ITEM = "w-[78%] shrink-0 snap-start sm:w-[45%] md:w-auto";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "inicio" });
  return metadatosPagina(locale, "", { titulo: t("meta_titulo"), descripcion: t("meta_texto") });
}

// El titular lleva en cursiva lo que va después de la coma.
function Titular({ texto, lujo = false }: { texto: string; lujo?: boolean }) {
  const i = texto.indexOf(", ");
  if (i === -1) return <>{texto}</>;
  return (
    <>
      {texto.slice(0, i + 1)}
      {lujo ? <br /> : " "}
      <em className={`italic ${lujo ? "" : "text-tierra"}`}>{texto.slice(i + 2)}</em>
    </>
  );
}

// La foto de una sala de la portada. En vertical se usa un recorte centrado en
// la canasta (public/ambientes/vertical): en un teléfono solo se ve esa parte,
// y así no se descarga la foto panorámica entera. La primera se precarga.
function FotoSala({ slug, alt, primera = false }: { slug: string; alt: string; primera?: boolean }) {
  const comun = { alt, fill: true, fetchPriority: primera ? "high" : "low", loading: primera ? "eager" : "lazy" } as const;
  const vertical = getImageProps({ ...comun, src: `/ambientes/vertical/${slug}.webp`, sizes: "89svh" }).props;
  const horizontal = getImageProps({ ...comun, src: `/ambientes/${slug}.webp`, sizes: "100vw" }).props;
  return (
    <>
      {primera && (
        <>
          <link rel="preload" as="image" media="(orientation: portrait)" imageSrcSet={vertical.srcSet} imageSizes="89svh" fetchPriority="high" />
          <link rel="preload" as="image" media="(orientation: landscape)" imageSrcSet={horizontal.srcSet} imageSizes="100vw" fetchPriority="high" />
        </>
      )}
      <picture>
        <source media="(orientation: portrait)" srcSet={vertical.srcSet} sizes="89svh" />
        <img {...horizontal} alt={alt} className="object-fill" />
      </picture>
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
  const g = await getTranslations("galeria");
  const c = await getTranslations("coleccion");
  const d = await getTranslations("descubre");
  const m = await getTranslations("menu");
  const destacadas = await canastasDestacadas(locale);
  const principal = destacadas.find((x) => x.fotoUrl);
  const { temas, nosotros, visitanos } = contenidoPara(locale);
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
  // Cada puerta usa una foto distinta.
  const usadas = new Set([principal?.fotoUrl]);
  const conPiezas = await Promise.all(entradas.map(async (e) => ({ ...e, piezas: await canastasColeccion(locale, e.filtros) })));
  const puertas = conPiezas
    .filter((e) => e.piezas.length > 0)
    .map((e, i) => {
      // Mejor una pieza con recorte, para ponerla sin teñir sobre el panel.
      // Y una que no esté ya girando en la portada.
      const libres = e.piezas.filter((x) => x.fotoUrl && !usadas.has(x.fotoUrl));
      const p =
        libres.find((x) => recorteAlto(x.slug) && !PORTADA.includes(x.slug)) ??
        libres.find((x) => recorteDe(x.slug)) ??
        libres[0] ??
        e.piezas.find((x) => x.fotoUrl);
      usadas.add(p?.fotoUrl);
      return { ...e, n: e.piezas.length, foto: p ? (recorteDe(p.slug) ?? p.fotoUrl) : null, tono: TONOS[i % TONOS.length] };
    });
  const todas = await canastasColeccion(locale, {});
  // Canastas de la portada, ya recortadas en /public/recortes; solo las que siguen en la colección.
  const portada = PORTADA.map((slug) => todas.find((x) => x.slug === slug)).filter((x) => x !== undefined);

  return (
    <main className="flex flex-1 flex-col">
      <JsonLd datos={datosSitio()} />
      <JsonLd datos={datosGaleria(locale, t("meta_texto"), visitanos.mapaEnlace)} />
      {/* 1. Portada a pantalla completa, bajo el encabezado transparente. Cada
          canasta se ve en una sala ambientada que ocupa toda la pantalla, con un
          fundido lento entre una y otra. El texto se pone del lado libre de cada
          foto. Solo CSS. */}
      <DesplazamientoPortada />
      <section className="portada relative isolate -mt-[73px] h-[100svh] min-h-[620px] overflow-hidden bg-[#16110d] text-[#f4efe6] [container-type:size]">
        {portada.map((x, i) => {
          const { caja, lado } = ESCENA[x.slug];
          const [izq, arriba, ancho, alto] = caja;
          const alt = t("portada_alt", { nombre: x.nombre });
          const vars = { "--i": i, "--bx": (izq + ancho / 2) / 100, "--by": (arriba + alto / 2) / 100 } as CSSProperties;
          return (
            <div key={x.slug} className="portada-escena absolute inset-0" style={vars}>
              {/* La foto, cubriendo la pantalla */}
              <div className="portada-lienzo absolute">
                <div className="portada-sala absolute inset-0">
                  {i === 0 ? <FotoSala slug={x.slug} alt={alt} primera /> : <Diferido><FotoSala slug={x.slug} alt={alt} /></Diferido>}
                  <div aria-hidden="true" className="portada-fundido absolute inset-x-0 bottom-0 h-[30%]" />
                </div>
              </div>

              {/* El texto, del lado libre */}
              <div className={`portada-texto portada-${lado} absolute flex flex-col justify-end px-6 pb-12 lg:justify-center lg:pb-0`}>
                <p className="mb-4 text-[10px] font-medium uppercase tracking-[0.3em] text-[#fbf8f2]/90 md:mb-5 md:text-[11px]">{t("antetitulo")}</p>
                {i === 0 ? (
                  <h1 className="font-lujo text-[2.5rem] font-light leading-[1.05] min-[400px]:text-[2.8rem] md:text-[3.4rem] xl:text-[3.8rem]">
                    <Titular texto={t("titular")} lujo />
                  </h1>
                ) : (
                  <p aria-hidden="true" className="font-lujo text-[2.5rem] font-light leading-[1.05] min-[400px]:text-[2.8rem] md:text-[3.4rem] xl:text-[3.8rem]">
                    <Titular texto={t("titular")} lujo />
                  </p>
                )}
                <span aria-hidden="true" className="mt-5 block h-px w-14 bg-[#fbf8f2]/70 md:mt-7" />
                <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.28em] md:mt-6">{x.nombre}</p>
                <p className="mt-2 max-w-sm font-lujo text-xl font-light italic leading-snug text-[#fbf8f2]/95 md:text-[1.4rem]">{t(`portada_frases.${x.slug}`)}</p>
                <Link
                  href={`/${locale}/coleccion/${x.slug}`}
                  className="mt-5 self-start border-b border-[#fbf8f2]/70 pb-1 text-[11px] font-medium uppercase tracking-[0.28em] transition-colors hover:border-[#f4efe6]"
                >
                  {t("ver_pieza")}
                </Link>
              </div>
            </div>
          );
        })}

        {/* Sombras fijas: arriba para el menú y abajo para el pie de la portada */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#16110d]/75 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-40 bg-gradient-to-t from-[#16110d]/80 to-transparent lg:block" />

        {/* Pie de la portada */}
        <div className="portada-sombra pointer-events-none absolute inset-x-0 bottom-0 hidden items-end justify-between px-6 pb-7 text-[11px] font-medium uppercase tracking-[0.28em] text-[#f4efe6]/80 lg:flex lg:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]">
          <span>{t("lugar")}</span>
          <span className="text-[10px] text-[#f4efe6]/65">{t("ambientacion")}</span>
          <a href="#historia" className="pointer-events-auto inline-flex items-center gap-3 transition-colors hover:text-[#f4efe6]">
            {t("bajar")}
            <span aria-hidden="true" className="invita-bajar block h-6 w-px bg-current" />
          </a>
        </div>
        <p className="pointer-events-none absolute right-4 top-[84px] bg-[#16110d]/55 px-2 py-1 text-[9px] uppercase tracking-[0.24em] text-[#f4efe6]/90 backdrop-blur-sm lg:hidden">{t("ambientacion")}</p>
      </section>

      {/* 2. Cifras */}
      {/* Sobre el fondo claro, como fichas de museo: línea fina arriba y la cifra en terracota. */}
      <section className="mx-auto w-full max-w-6xl px-6 pt-16">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-10">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="aparecer flex flex-col border-t border-jagua/30 pt-5">
              <dt className="order-2 mt-2 text-[15px] leading-snug text-texto-suave">{t(`cifra${n}_texto`)}</dt>
              <dd className="order-1 font-display text-3xl leading-none text-tierra md:text-4xl">{t(`cifra${n}`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. Entrar a la colección: mosaico editorial, una puerta grande y las demás alrededor */}
      {puertas.length > 0 && (
        <section className="mx-auto w-full max-w-6xl px-6 pt-24">
          <h2 className="font-display text-4xl md:text-5xl">{c("titulo")}</h2>
          <p className="mt-4 max-w-2xl text-lg text-texto-suave">{c("texto")}</p>
          <ul className="mt-10 grid grid-cols-2 gap-4 md:h-[34rem] md:grid-cols-4 md:grid-rows-2">
            {[...puertas, null].map((p, i, lista) => {
              // La primera ocupa 2×2; las demás reparten el otro bloque de 2×2.
              const resto = lista.length - 1;
              const forma =
                i === 0
                  ? "col-span-2 aspect-square md:aspect-auto md:row-span-2"
                  : resto === 1
                    ? "col-span-2 aspect-[2/1] md:aspect-auto md:row-span-2"
                    : resto === 2 || (resto === 3 && i === 1)
                      ? "col-span-2 aspect-[2/1] md:aspect-auto"
                      : "aspect-square md:aspect-auto";
              if (!p)
                return (
                  <li key="todas" className={`aparecer ${forma}`}>
                    <Link
                      href={`/${locale}/coleccion`}
                      className="group flex h-full flex-col justify-between bg-jagua p-6 text-arena transition-colors hover:bg-tierra"
                    >
                      <span className="font-display text-5xl text-ocre md:text-6xl">{todas.length}</span>
                      <span>
                        <span className="block font-display text-2xl md:text-3xl">{t("todas_titulo")}</span>
                        <span className="mt-1 inline-block text-sm text-tarjeta transition-transform group-hover:translate-x-1">→</span>
                      </span>
                    </Link>
                  </li>
                );
              return (
                <li key={p.consulta} className={`aparecer ${forma}`}>
                  <Link
                    href={`/${locale}/coleccion?${p.consulta}`}
                    className="group relative isolate flex h-full overflow-hidden p-6"
                    style={{ backgroundColor: p.tono }}
                  >
                    {p.foto ? (
                      // La canasta entera, al lado o debajo del texto, nunca encima.
                      <div
                        className={`absolute -z-10 ${
                          i === 0 ? "inset-x-6 bottom-4 top-28" : forma.includes("col-span-2") ? "inset-y-3 right-3 w-1/2" : "inset-x-3 bottom-2 top-20"
                        }`}
                        style={{ backgroundColor: p.tono }}
                      >
                        <Image
                          src={p.foto}
                          alt=""
                          fill
                          sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                          className={`object-contain drop-shadow-[0_18px_20px_rgba(58,26,12,0.3)] transition-transform duration-700 group-hover:scale-105 ${
                            i === 0 ? "object-bottom" : "object-right-bottom"
                          }`}
                        />
                      </div>
                    ) : (
                      <div aria-hidden="true" className="patron absolute inset-0 -z-10" />
                    )}
                    <div className="self-start">
                      <p className={`font-display leading-none ${i === 0 ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"}`}>{p.texto}</p>
                      <p className="mt-2 text-sm font-semibold text-tierra">
                        {t("n_piezas", { n: p.n })}{" "}
                        <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* 4. Toda la colección en una tira con flechas */}
      <section className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl md:text-5xl">{t("todas_titulo")}</h2>
          <Link href={`/${locale}/coleccion`} className="font-semibold text-tierra hover:underline">
            {t("ver_toda")}
          </Link>
        </div>
        {todas.length === 0 ? (
          <p className="mt-8 text-texto-suave">{t("sin_piezas")}</p>
        ) : (
          <div className="mt-8">
            <Carrusel etiqueta={t("todas_titulo")} anterior={t("anteriores")} siguiente={t("siguientes")}>
              {todas.slice(0, 12).map((x) => (
                <li key={x.slug} className="w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-[23%]">
                  <TarjetaCanasta datos={x} locale={locale} sizes="(min-width: 1024px) 23vw, (min-width: 768px) 30vw, (min-width: 640px) 42vw, 72vw" />
                </li>
              ))}
              <li className="w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-[23%]">
                <Link
                  href={`/${locale}/coleccion`}
                  className="group flex aspect-square flex-col justify-end bg-jagua p-6 text-arena transition-colors hover:bg-tierra"
                >
                  <span className="font-display text-2xl">{t("ver_n", { n: todas.length })}</span>
                  <span aria-hidden="true" className="mt-2 text-ocre transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </li>
            </Carrusel>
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

      {/* 6. Cómo nace una canasta: los artículos de Descubre en orden, como
          láminas oscuras con un detalle de tejido, en el tono de la portada.
          Las fotos son de canastas de la galería (la 3, una a medio tejer). */}
      <section className="bg-[#16110d] py-24 text-[#f4efe6] md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-[#f4efe6]/70">{d("antetitulo")}</p>
              <h2 className="mt-4 font-lujo text-5xl font-light leading-[1.05] md:text-6xl">{d("titulo")}</h2>
            </div>
            <Link
              href={`/${locale}/descubre`}
              className="border-b border-[#f4efe6]/50 pb-1 text-[11px] font-medium uppercase tracking-[0.28em] transition-colors hover:border-[#f4efe6]"
            >
              {d("todos")}
            </Link>
          </div>
          <ol className={`mt-14 ${TIRA} md:grid-cols-4 md:gap-5`}>
            {pasos.map((tema, i) => (
              <li key={tema.slug} className={`aparecer ${TIRA_ITEM}`}>
                <Link href={`/${locale}/descubre/${tema.slug}`} className="group relative block aspect-[3/4] overflow-hidden bg-[#2a211a] ring-1 ring-[#f4efe6]/10">
                  <Image
                    src={`/pasos/${i + 1}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 25vw, 78vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.05]"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#16110d] via-[#16110d]/75 to-[#16110d]/5" />
                  <div className="absolute inset-x-0 bottom-0 flex flex-col p-6">
                    <span className="font-lujo text-2xl font-light italic text-[#e9b25c]">{["I", "II", "III", "IV"][i]}</span>
                    <h3 className="mt-2 font-lujo text-[1.6rem] font-light leading-[1.15]">{tema.titulo}</h3>
                    <p className="mt-3 text-[14px] leading-relaxed text-[#f4efe6]/80">{tema.bajada}</p>
                    <span className="mt-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em]">
                      <span aria-hidden="true" className="block h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
                      {d("leer").replace(" →", "")}
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Respaldo: la opinión de un experto y el libro. Página clara de marfil
          entre dos secciones oscuras, con la misma tipografía fina de la portada. */}
      {respaldo?.cifra && (
        <section className="bg-[#f4efe6] py-24 text-[#16110d] md:py-32">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-2 md:gap-0">
            <div className="aparecer md:pr-16">
              <p className="font-lujo text-[7rem] font-light leading-[0.85] tracking-tight text-tierra [font-variant-numeric:lining-nums] md:text-[10rem]">{respaldo.cifra.valor}</p>
              <span aria-hidden="true" className="mt-8 block h-px w-12 bg-[#16110d]/40" />
              <p className="mt-8 max-w-md font-lujo text-[1.7rem] font-light italic leading-snug md:text-[2rem]">{respaldo.cifra.texto}</p>
              <Link
                href={`/${locale}/descubre/${respaldo.slug}`}
                className="group mt-10 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em]"
              >
                <span aria-hidden="true" className="block h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
                {respaldo.titulo}
              </Link>
            </div>
            {libro && (
              <div className="aparecer border-t border-[#16110d]/15 pt-12 md:border-l md:border-t-0 md:pl-16 md:pt-0 md:self-center">
                <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-tierra">{libro.titulo}</p>
                <p className="mt-6 font-lujo text-[1.45rem] font-light leading-[1.5] md:text-[1.6rem]">{libro.parrafos[0]}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. Recorrido por la galería: al bajar, la sección se queda fija y las fotos
          del local pasan de lado, como caminando por la tienda. Solo CSS
          (animation-timeline); sin soporte o con movimiento reducido es una tira
          que se desliza con el dedo. */}
      <div className="patron h-3" aria-hidden="true" />
      <section aria-labelledby="recorrido" className="recorrido bg-jagua text-arena">
        <div className="recorrido-fijo">
          <div className="mx-auto w-full max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{g("recorrido_ante")}</p>
            <h2 id="recorrido" className="mt-3 font-display text-4xl md:text-5xl">{g("por_dentro")}</h2>
          </div>
          {/* Enfocable: sin la animación es una tira que se recorre también con las flechas del teclado. */}
          <div className="recorrido-pista" tabIndex={0}>
          <ul className="recorrido-lista">
            {RECORRIDO.map((f) => (
              <li key={f.src} className="shrink-0 snap-start">
                <figure>
                  <div className={`relative overflow-hidden bg-[#2a3042] ${f.vertical ? "recorrido-vertical" : "recorrido-horizontal"}`}>
                    <Image
                      src={`/galeria/${f.src}.webp`}
                      alt={g(`alt_${f.clave}`)}
                      fill
                      sizes={f.vertical ? "(min-width: 768px) 36vw, 80vw" : "(min-width: 768px) 64vw, 85vw"}
                      loading="eager"
                      fetchPriority="low"
                      className="recorrido-foto object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-tarjeta">{g(`pie_${f.clave}`)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          </div>
          <div aria-hidden="true" className="mx-auto h-0.5 w-full max-w-6xl px-6">
            <div className="h-full bg-arena/15">
              <div className="recorrido-avance h-full origin-left bg-ocre" />
            </div>
          </div>
        </div>
      </section>

      {/* 9. Cierre, a continuación del recorrido */}
      <section className="bg-jagua pb-24 pt-8 text-arena">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl md:text-5xl">{t("cierre_titulo")}</h2>
          <p className="mt-5 max-w-xl text-tarjeta">{t("cierre_texto")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={WHATSAPP} className="bg-ocre px-5 py-3.5 font-semibold text-jagua transition-transform hover:-translate-y-0.5">
              {t("escribenos")}
            </a>
            <Link href={`/${locale}/visitanos`} className="border-[1.5px] border-arena px-5 py-3.5 font-semibold transition-colors hover:bg-arena hover:text-jagua">
              {m("visitanos")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
