import type { Tema } from "@/content/contenido";
import type { Etnia } from "@/lib/canastas";

// Los artículos de Descubre agrupados por tema. El primero de la lista
// (el Darién) se muestra aparte como "Para empezar".
export const GRUPOS = [
  {
    clave: "grupo_gente",
    slugs: ["wounaan-y-embera", "como-nacio-un-arte-nuevo", "las-mujeres-detras-de-cada-pieza"],
  },
  { clave: "grupo_oficio", slugs: ["de-palma-a-canasta", "como-se-teje-una-hosig-di"] },
  {
    clave: "grupo_coleccion",
    slugs: ["guia-del-coleccionista", "como-cuidar-tu-canasta", "las-mejores-canastas-del-mundo"],
  },
] as const;

export function grupoDe(slug: string) {
  return GRUPOS.find((g) => (g.slugs as readonly string[]).includes(slug));
}

// Minutos de lectura, a unas 200 palabras por minuto.
export function minutosLectura(tema: Tema): number {
  const textos = [
    tema.bajada,
    tema.cifra?.texto ?? "",
    tema.datoCurioso ?? "",
    ...tema.secciones.flatMap((s) => [s.titulo, ...s.parrafos, ...(s.lista ?? []).map((x) => `${x.lead ?? ""} ${x.texto}`)]),
    ...(tema.tabla?.filas.flat() ?? []),
  ];
  const palabras = textos.join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / 200));
}

// Ancla de una sección a partir de su título ("Cómo se tiñe" → "como-se-tine").
export function idSeccion(titulo: string): string {
  return titulo
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Si el artículo enlaza a la colección filtrada por un solo pueblo, devuelve
// ese pueblo; si enlaza a los dos o a ninguno, no hay filtro.
export function etniaDeEnlaces(tema: Tema): Etnia | undefined {
  const pueblos = new Set(tema.enlaces.map((e) => e.href.match(/etnia=(wounaan|embera)/)?.[1]).filter(Boolean));
  return pueblos.size === 1 ? ([...pueblos][0] as Etnia) : undefined;
}
