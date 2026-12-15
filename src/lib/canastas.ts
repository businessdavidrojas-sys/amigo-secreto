import { cacheTag } from "next/cache";
import { supabase } from "./supabase";

export type Etnia = "wounaan" | "embera";
export type Diseno = "geometrico" | "figurativo" | "mixto";
export type Puntada = "peine" | "escalera";

export type Canasta = {
  slug: string;
  nombre: string;
  etnia: Etnia | null; // puede faltar mientras se confirma el pueblo
  diseno: Diseno | null;
  puntada: Puntada | null;
  altoCm: number | null;
  diametroCm: number | null;
  estado: "disponible" | "reservada" | "vendida";
  fotoUrl: string | null;
  fotoUrl2: string | null;
  tejedora: string | null;
  destacada: boolean;
};

type Fila = {
  slug: string;
  nombre: Record<string, string>;
  etnia: Etnia | null; // puede faltar mientras se confirma el pueblo
  diseno: Diseno | null;
  puntada: Puntada | null;
  alto_cm: number | null;
  diametro_cm: number | null;
  estado: Canasta["estado"];
  fotos: string[];
  destacada: boolean;
  tejedoras: { nombre: string } | null;
};

const COLUMNAS =
  "slug, nombre, etnia, diseno, puntada, alto_cm, diametro_cm, estado, fotos, destacada, tejedoras(nombre)";

// Las fotos se guardan como rutas en Storage; aquí se arma la URL pública.
function urlFoto(ruta: string | undefined): string | null {
  if (!ruta) return null;
  // Se quita la barra final por si la variable de entorno la trae.
  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").replace(/\/+$/, "");
  return `${base}/storage/v1/object/public/canastas/${ruta}`;
}

// El nombre se guarda en varios idiomas; si falta el pedido, se usa el español.
function nombreEn(nombre: Record<string, string>, locale: string): string {
  return nombre[locale] ?? nombre.es;
}

function aCanasta(f: Fila, locale: string): Canasta {
  return {
    slug: f.slug,
    nombre: nombreEn(f.nombre, locale),
    etnia: f.etnia,
    diseno: f.diseno,
    puntada: f.puntada,
    altoCm: f.alto_cm,
    diametroCm: f.diametro_cm,
    estado: f.estado,
    fotoUrl: urlFoto(f.fotos[0]),
    fotoUrl2: urlFoto(f.fotos[1]),
    tejedora: f.tejedoras?.nombre ?? null,
    destacada: f.destacada,
  };
}

// Canastas destacadas para el Inicio.
export async function canastasDestacadas(locale: string): Promise<Canasta[]> {
  "use cache";
  cacheTag("canastas");

  const { data, error } = await supabase
    .from("canastas")
    .select(COLUMNAS)
    .eq("destacada", true)
    .order("creada_en", { ascending: false })
    .limit(6)
    .returns<Fila[]>();

  if (error) throw new Error(`No se pudieron cargar las canastas: ${error.message}`);
  return data.map((f) => aCanasta(f, locale));
}

export type FiltrosColeccion = {
  diseno?: Diseno;
  etnia?: Etnia;
  tamano?: "pequena" | "mediana" | "grande";
  disponibles?: boolean;
};

// Canastas de la Colección, con los filtros de la URL.
export async function canastasColeccion(
  locale: string,
  filtros: FiltrosColeccion,
): Promise<Canasta[]> {
  "use cache";
  cacheTag("canastas");

  let consulta = supabase.from("canastas").select(COLUMNAS).order("creada_en", { ascending: false });

  if (filtros.diseno) consulta = consulta.eq("diseno", filtros.diseno);
  if (filtros.etnia) consulta = consulta.eq("etnia", filtros.etnia);
  if (filtros.disponibles) consulta = consulta.eq("estado", "disponible");

  // Tamaño según el diámetro en cm; los rangos son una primera propuesta.
  if (filtros.tamano === "pequena") consulta = consulta.lt("diametro_cm", 20);
  if (filtros.tamano === "mediana") consulta = consulta.gte("diametro_cm", 20).lt("diametro_cm", 35);
  if (filtros.tamano === "grande") consulta = consulta.gte("diametro_cm", 35);

  const { data, error } = await consulta.returns<Fila[]>();
  if (error) throw new Error(`No se pudo cargar la colección: ${error.message}`);
  return data.map((f) => aCanasta(f, locale));
}

export type CanastaDetalle = {
  slug: string;
  nombre: string;
  descripcion: string | null;
  etnia: Etnia | null; // puede faltar mientras se confirma el pueblo
  diseno: Diseno | null;
  puntada: Puntada | null;
  altoCm: number | null;
  diametroCm: number | null;
  tintes: string[];
  estado: Canasta["estado"];
  fotoUrls: string[];
  tejedora: { nombre: string; comunidad: string | null } | null;
};

type FilaDetalle = {
  slug: string;
  nombre: Record<string, string>;
  descripcion: Record<string, string>;
  etnia: Etnia | null; // puede faltar mientras se confirma el pueblo
  diseno: Diseno | null;
  puntada: Puntada | null;
  alto_cm: number | null;
  diametro_cm: number | null;
  tintes: string[];
  estado: Canasta["estado"];
  fotos: string[];
  tejedoras: { nombre: string; comunidad: string | null } | null;
};

// Todos los slugs, para generar cada ficha al compilar.
export async function canastasSlugs(): Promise<string[]> {
  "use cache";
  cacheTag("canastas");

  const { data, error } = await supabase.from("canastas").select("slug").returns<{ slug: string }[]>();
  if (error) throw new Error(`No se pudieron cargar los slugs: ${error.message}`);
  return data.map((f) => f.slug);
}

// Una canasta completa para su ficha; null si el slug no existe.
export async function canastaPorSlug(slug: string, locale: string): Promise<CanastaDetalle | null> {
  "use cache";
  cacheTag("canastas");

  const { data, error } = await supabase
    .from("canastas")
    .select("slug, nombre, descripcion, etnia, diseno, puntada, alto_cm, diametro_cm, tintes, estado, fotos, tejedoras(nombre, comunidad)")
    .eq("slug", slug)
    .maybeSingle()
    .returns<FilaDetalle | null>();

  if (error) throw new Error(`No se pudo cargar la canasta: ${error.message}`);
  if (!data) return null;

  const descripcion = data.descripcion ? nombreEn(data.descripcion, locale) : "";

  return {
    slug: data.slug,
    nombre: nombreEn(data.nombre, locale),
    descripcion: descripcion || null,
    etnia: data.etnia,
    diseno: data.diseno,
    puntada: data.puntada,
    altoCm: data.alto_cm,
    diametroCm: data.diametro_cm,
    tintes: data.tintes ?? [],
    estado: data.estado,
    fotoUrls: (data.fotos ?? []).map((r) => urlFoto(r)).filter((u): u is string => !!u),
    tejedora: data.tejedoras,
  };
}
