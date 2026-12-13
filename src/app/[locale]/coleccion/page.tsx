import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TarjetaCanasta from "@/components/TarjetaCanasta";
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
    titulo: `${t("titulo")} · Galería de Artes Indígenas`,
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

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <h1 className="font-display text-4xl md:text-6xl">{t("titulo")}</h1>
      <p className="mt-5 max-w-2xl text-lg text-texto-suave">{t("texto")}</p>
      <Suspense fallback={null}>
        <Resultados locale={locale} busqueda={searchParams} />
      </Suspense>
    </main>
  );
}

// Filtros y cuadrícula: dependen de la URL, por eso van dentro de Suspense.
async function Resultados({ locale, busqueda }: { locale: string; busqueda: Busqueda }) {
  const filtros = leerFiltros(await busqueda);
  const t = await getTranslations("coleccion");
  const piezas = await canastasColeccion(locale, filtros);

  // Cada chip cambia un solo filtro; "Todas" los quita todos.
  const url = (cambio: Partial<Record<keyof FiltrosColeccion, string | undefined>>) => {
    const p = new URLSearchParams();
    const actual: Record<string, string | undefined> = {
      diseno: filtros.diseno,
      etnia: filtros.etnia,
      tamano: filtros.tamano,
      disponibles: filtros.disponibles ? "1" : undefined,
      ...cambio,
    };
    for (const [k, v] of Object.entries(actual)) if (v) p.set(k, v);
    const qs = p.toString();
    return `/${locale}/coleccion${qs ? `?${qs}` : ""}`;
  };

  const chips: { texto: string; href: string; activo: boolean }[] = [
    { texto: t("todas"), href: `/${locale}/coleccion`, activo: Object.keys(filtros).length === 0 },
    { texto: t("geometricas"), href: url({ diseno: "geometrico" }), activo: filtros.diseno === "geometrico" },
    { texto: t("figurativas"), href: url({ diseno: "figurativo" }), activo: filtros.diseno === "figurativo" },
    { texto: t("wounaan"), href: url({ etnia: "wounaan" }), activo: filtros.etnia === "wounaan" },
    { texto: t("embera"), href: url({ etnia: "embera" }), activo: filtros.etnia === "embera" },
    { texto: t("pequenas"), href: url({ tamano: "pequena" }), activo: filtros.tamano === "pequena" },
    { texto: t("medianas"), href: url({ tamano: "mediana" }), activo: filtros.tamano === "mediana" },
    { texto: t("grandes"), href: url({ tamano: "grande" }), activo: filtros.tamano === "grande" },
    { texto: t("disponibles"), href: url({ disponibles: filtros.disponibles ? undefined : "1" }), activo: !!filtros.disponibles },
  ];

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2">
        {chips.map((c) => (
          <Link
            key={c.texto}
            href={c.href}
            aria-current={c.activo ? "page" : undefined}
            className={`border px-3.5 py-2 text-sm ${
              c.activo ? "border-tierra bg-tierra text-arena" : "border-jagua/30 hover:border-jagua"
            }`}
          >
            {c.texto}
          </Link>
        ))}
      </div>

      {piezas.length === 0 ? (
        <p className="mt-16 text-texto-suave">{t("vacia")}</p>
      ) : (
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {piezas.map((c) => (
            <TarjetaCanasta key={c.slug} datos={c} locale={locale} nivel="h2" />
          ))}
        </div>
      )}
    </>
  );
}
