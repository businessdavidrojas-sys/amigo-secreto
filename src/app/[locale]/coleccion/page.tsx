import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TarjetaCanasta from "@/components/TarjetaCanasta";
import TuCompra from "@/components/TuCompra";
import { contenidoPara } from "@/content/contenido";
import { canastasColeccion, type Diseno, type Etnia, type FiltrosColeccion } from "@/lib/canastas";
import { metadatosPagina } from "@/lib/sitio";

type Params = Promise<{ locale: string }>;
type Busqueda = Promise<Record<string, string | string[] | undefined>>;

const DISENOS: Diseno[] = ["geometrico", "figurativo", "mixto"];
const ETNIAS: Etnia[] = ["wounaan", "embera"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "coleccion" });
  return metadatosPagina(locale, "/coleccion", {
    titulo: `${t("meta_titulo")} · Galería de Arte Indígena`,
    descripcion: t("texto"),
  });
}

// Convierte la URL en filtros; valores desconocidos se ignoran.
function leerFiltros(q: Record<string, string | string[] | undefined>): FiltrosColeccion {
  const valor = (k: string) => (typeof q[k] === "string" ? (q[k] as string) : undefined);
  const f: FiltrosColeccion = {};
  if (DISENOS.includes(valor("diseno") as Diseno)) f.diseno = valor("diseno") as Diseno;
  if (ETNIAS.includes(valor("etnia") as Etnia)) f.etnia = valor("etnia") as Etnia;
  const tamano = valor("tamano");
  if (tamano === "pequena" || tamano === "mediana" || tamano === "grande") f.tamano = tamano;
  if (valor("disponibles") === "1") f.disponibles = true;
  return f;
}

const WHATSAPP = "https://wa.me/50766590759";

export default async function Coleccion({
  params,
  searchParams,
}: {
  params: Params;
  searchParams: Busqueda;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("coleccion");
  const inicio = await getTranslations("inicio");

  return (
    <main className="flex flex-1 flex-col">
      <header className="mx-auto w-full max-w-6xl px-6 pb-10 pt-16">
        <h1 className="font-display text-4xl md:text-6xl">{t("titulo")}</h1>
        <p className="mt-5 max-w-2xl text-lg text-texto-suave">{t("texto")}</p>
      </header>

      {/* Mientras llegan las piezas se reserva su espacio, para que lo de abajo no salte. */}
      <Suspense
        fallback={
          <div aria-hidden="true" className="min-h-svh border-t border-jagua/15">
            <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-5 gap-y-10 px-6 pt-24 lg:grid-cols-3">
              {Array.from({ length: 6 }, (_, i) => (
                <div key={i} className="aspect-square animate-pulse bg-tarjeta" />
              ))}
            </div>
          </div>
        }
      >
        <Resultados locale={locale} busqueda={searchParams} />
      </Suspense>

      {/* Lo que significa tu compra */}
      <div className="mt-24">
        <TuCompra locale={locale} puntos={false} />
      </div>

      {/* Cierre: quien no encuentra su pieza, escribe */}
      <section className="bg-jagua py-20 text-arena">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-display text-4xl md:text-5xl">{inicio("cierre_titulo")}</h2>
          <p className="mt-5 max-w-xl text-tarjeta">{inicio("cierre_texto")}</p>
          <a href={WHATSAPP} className="mt-8 inline-block bg-ocre px-5 py-3.5 font-semibold text-jagua transition-transform hover:-translate-y-0.5">
            {inicio("escribenos")}
          </a>
        </div>
      </section>
    </main>
  );
}

type Chip = { texto: string; href: string; activo: boolean };

// Filtros, cuadrícula y tarjeta de historia: dependen de la URL, por eso van dentro de Suspense.
async function Resultados({ locale, busqueda }: { locale: string; busqueda: Busqueda }) {
  const filtros = leerFiltros(await busqueda);
  const t = await getTranslations("coleccion");
  const inicio = await getTranslations("inicio");
  const piezas = await canastasColeccion(locale, filtros);
  const { temas } = contenidoPara(locale);

  // Cada chip cambia un solo filtro; si ya está activo, lo quita.
  const url = (clave: keyof FiltrosColeccion, valor: string) => {
    const actual: Record<string, string | undefined> = {
      diseno: filtros.diseno,
      etnia: filtros.etnia,
      tamano: filtros.tamano,
      disponibles: filtros.disponibles ? "1" : undefined,
    };
    actual[clave] = actual[clave] === valor ? undefined : valor;
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(actual)) if (v) p.set(k, v);
    const qs = p.toString();
    return `/${locale}/coleccion${qs ? `?${qs}` : ""}`;
  };
  const chip = (clave: keyof FiltrosColeccion, valor: string, texto: string, activo: boolean): Chip => ({
    texto,
    href: url(clave, valor),
    activo,
  });

  const grupos: { titulo: string; chips: Chip[] }[] = [
    {
      titulo: t("pueblo"),
      chips: [
        chip("etnia", "wounaan", t("wounaan"), filtros.etnia === "wounaan"),
        chip("etnia", "embera", t("embera"), filtros.etnia === "embera"),
      ],
    },
    {
      titulo: t("diseno"),
      chips: [
        chip("diseno", "geometrico", t("geometricas"), filtros.diseno === "geometrico"),
        chip("diseno", "figurativo", t("figurativas"), filtros.diseno === "figurativo"),
      ],
    },
    {
      titulo: t("tamano"),
      chips: [
        chip("tamano", "pequena", t("pequenas"), filtros.tamano === "pequena"),
        chip("tamano", "mediana", t("medianas"), filtros.tamano === "mediana"),
        chip("tamano", "grande", t("grandes"), filtros.tamano === "grande"),
      ],
    },
    { titulo: "", chips: [chip("disponibles", "1", t("disponibles"), !!filtros.disponibles)] },
  ];
  const hayFiltros = Object.keys(filtros).length > 0;

  // Tarjeta de historia dentro de la cuadrícula: el pueblo si se filtra por él,
  // si no, cómo reconocer una canasta excepcional.
  const historia = temas.find((x) => x.slug === (filtros.etnia ? "wounaan-y-embera" : "guia-del-coleccionista"));
  const tarjetaHistoria = historia && (
    <li key="historia" className="aparecer col-span-2 sm:col-span-1">
      <Link
        href={`/${locale}/descubre/${historia.slug}`}
        className="group flex h-full min-h-64 flex-col justify-between bg-jagua p-6 text-arena"
      >
        {historia.cifra ? (
          <div>
            <p className="font-display text-3xl leading-tight text-ocre md:text-4xl">{historia.cifra.valor}</p>
            <p className="mt-3 text-tarjeta">{historia.cifra.texto}</p>
          </div>
        ) : (
          <p className="text-tarjeta">{historia.bajada}</p>
        )}
        <p className="mt-8 font-display text-xl leading-snug group-hover:text-ocre">
          {historia.titulo} <span aria-hidden="true">→</span>
        </p>
      </Link>
    </li>
  );

  const items = piezas.map((c) => (
    <li key={c.slug}>
      <TarjetaCanasta datos={c} locale={locale} nivel="h2" sizes="(min-width: 1024px) 33vw, 50vw" />
    </li>
  ));
  // La historia va después de la segunda pieza (o al final si hay menos).
  if (tarjetaHistoria) items.splice(Math.min(2, items.length), 0, tarjetaHistoria);

  return (
    <>
      {/* Barra de filtros: fija al bajar; en el celular se desliza con el dedo */}
      <div className="sticky top-[72px] z-20 border-y border-jagua/15 bg-arena/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-6 overflow-x-auto px-6 py-3">
          {grupos.map((g, i) => (
            <div key={i} role="group" aria-label={g.titulo || undefined} className="flex shrink-0 items-center gap-2">
              {g.titulo && (
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-texto-suave">{g.titulo}</span>
              )}
              {g.chips.map((c) => (
                <Link
                  key={c.href + c.texto}
                  href={c.href}
                  aria-current={c.activo ? "page" : undefined}
                  className={`whitespace-nowrap border px-3.5 py-1.5 text-sm transition-colors ${
                    c.activo ? "border-tierra bg-tierra text-arena" : "border-jagua/30 hover:border-jagua"
                  }`}
                >
                  {c.texto}
                  {c.activo && <span aria-hidden="true"> ×</span>}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-6">
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="text-sm text-texto-suave">
            {t("n_resultados", { n: piezas.length })}
          </p>
          {hayFiltros && (
            <Link href={`/${locale}/coleccion`} className="text-sm font-semibold text-tierra underline underline-offset-4">
              {t("quitar")}
            </Link>
          )}
        </div>

        {piezas.length === 0 ? (
          <div className="mt-10 border border-dashed border-jagua/30 p-10 text-center">
            <p className="font-display text-2xl">{t("vacia")}</p>
            <p className="mx-auto mt-3 max-w-md text-texto-suave">{t("vacia_texto")}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href={`/${locale}/coleccion`} className="bg-tierra px-5 py-3 font-semibold text-arena">
                {t("quitar")}
              </Link>
              <a href={WHATSAPP} className="border-[1.5px] border-jagua px-5 py-3 font-semibold">
                {inicio("escribenos")}
              </a>
            </div>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 sm:gap-y-14 lg:grid-cols-3">{items}</ul>
        )}
      </div>
    </>
  );
}
