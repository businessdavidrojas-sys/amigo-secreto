import Link from "next/link";
import { contenidoPara } from "@/content/contenido";

// "Lo que significa tu compra": el impacto real de comprar directo a quien teje.
// Todo el texto sale de contenido (artículo de las tejedoras y "Cómo trabajamos").
export function datosTuCompra(locale: string) {
  const { temas, nosotros } = contenidoPara(locale);
  const articulo = temas.find((x) => x.slug === "las-mujeres-detras-de-cada-pieza")!;
  const compra = articulo.secciones[articulo.secciones.length - 1];
  const marido = articulo.secciones[1];
  const lista = nosotros.secciones[2].lista ?? [];
  const puntos = [
    { lead: lista[0]?.lead, texto: lista[0]?.texto },
    // La última frase de "Del marido a la tejedora": hoy ellas controlan lo que ganan.
    { lead: marido.titulo, texto: marido.parrafos[0].split(/(?<=\.)\s+/).pop() },
    { lead: lista[2]?.lead, texto: lista[2]?.texto },
  ].filter((p) => p.lead && p.texto) as { lead: string; texto: string }[];
  return {
    titulo: compra.titulo,
    texto: compra.parrafos[0],
    puntos,
    enlace: { href: `/${locale}/descubre/${articulo.slug}`, texto: articulo.titulo },
  };
}

// Banda grande, para Inicio, Colección y Nosotros.
export default function TuCompra({ locale, puntos = true }: { locale: string; puntos?: boolean }) {
  const d = datosTuCompra(locale);
  return (
    <section aria-labelledby="tu-compra" className="bg-ocre text-jagua">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <h2 id="tu-compra" className="text-xs font-semibold uppercase tracking-[0.14em]">
          {d.titulo}
        </h2>
        <p className="aparecer mt-6 max-w-4xl font-display text-3xl leading-snug md:text-5xl md:leading-tight">{d.texto}</p>
        {puntos && d.puntos.length > 0 && (
          <ul className="mt-14 grid gap-8 border-t border-jagua/25 pt-10 md:grid-cols-3">
            {d.puntos.map((p) => (
              <li key={p.lead} className="aparecer">
                <p className="font-display text-xl">{p.lead}</p>
                <p className="mt-2 leading-relaxed text-jagua/85">{p.texto}</p>
              </li>
            ))}
          </ul>
        )}
        <Link href={d.enlace.href} className="mt-10 inline-block font-semibold underline underline-offset-4 hover:no-underline">
          {d.enlace.texto} →
        </Link>
      </div>
    </section>
  );
}

// Versión corta, junto al botón de compra de la ficha.
export function TuCompraCorta({ locale }: { locale: string }) {
  const d = datosTuCompra(locale);
  return (
    <aside aria-label={d.titulo} className="border-l-4 border-ocre bg-jagua p-6 text-arena">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{d.titulo}</p>
      <p className="mt-3 leading-relaxed">{d.texto}</p>
      <Link href={d.enlace.href} className="mt-4 inline-block text-sm font-semibold text-ocre underline underline-offset-4">
        {d.enlace.texto} →
      </Link>
    </aside>
  );
}
