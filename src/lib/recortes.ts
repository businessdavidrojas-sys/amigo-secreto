// Canastas con la foto principal recortada (sin el fondo de estudio), en
// /public/recortes/<slug>.webp, con su proporción (ancho / alto). Se ponen
// sobre un panel de color sin teñirlas. Una pieza nueva sin recorte se
// muestra con su foto normal.
const RECORTES: Record<string, number> = {
  "aguilas-harpias": 0.74,
  "ajedrez-blanco-y-negro": 0.95,
  "aves-silvestres": 0.88,
  "conica-amarillo-y-rojo": 0.6,
  "figura-humana-y-choza": 1.03,
  "futbol-messi-y-ronaldo": 0.92,
  "grecas-cafe-y-crema": 1.42,
  "grecas-rosa-y-amarillo": 1.23,
  "guacamayos-en-ramas": 0.86,
  "guacamayos-y-tucanes": 0.95,
  "mariposas": 0.55,
  "palmera-y-tapires": 1.0,
  "plato-bajo-negro-crema-vino": 2.21,
  "rosas-y-aves": 0.57,
  "zigzag-rojo-y-amarillo": 1.07,
};

export function recorteDe(slug: string): string | null {
  return slug in RECORTES ? `/recortes/${slug}.webp` : null;
}

// Para recuadros grandes: canastas que no son mucho más anchas que altas.
export function recorteAlto(slug: string): boolean {
  return (RECORTES[slug] ?? 99) <= 1.3;
}
