import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import TuCompra from "@/components/TuCompra";
import { contenidoPara } from "@/content/contenido";
import { metadatosPagina } from "@/lib/sitio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "nosotros" });
  return metadatosPagina(locale, "/nosotros", { titulo: t("meta_titulo"), descripcion: t("meta_texto") });
}

// Año mencionado en un texto (por ejemplo "2001"), para marcar la línea de tiempo.
function anio(texto: string) {
  return texto.match(/\b(19|20)\d{2}\b/)?.[0];
}

export default async function Nosotros({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("nosotros");
  const inicio = await getTranslations("inicio");
  const g = await getTranslations("galeria");
  const { nosotros, temas } = contenidoPara(locale);
  const [empezo, viaje, trabajamos, libro, tejedoras] = nosotros.secciones;
  const historia = [empezo, viaje];

  // La frase central del primer viaje, destacada como cita (es texto del mismo párrafo).
  const cita = viaje.parrafos[0].split(/(?<=\.)\s+/)[1];
  const articulo = (slug: string) => temas.find((x) => x.slug === slug);
  const mejores = articulo("las-mejores-canastas-del-mundo");
  const mujeres = articulo("las-mujeres-detras-de-cada-pieza");

  return (
    <main className="flex-1">
      {/* Portada: el recorrido del río a la ciudad. */}
      <header className="bg-jagua text-arena">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1.3fr_1fr] md:items-center md:py-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">{t("antetitulo")}</p>
            <h1 className="mt-4 font-display text-4xl leading-tight md:text-6xl">{nosotros.titulo}</h1>
            <p className="mt-6 max-w-xl text-xl text-tarjeta">{nosotros.bajada}</p>
          </div>
          <figure aria-label={t("ruta")} className="border border-arena/20 p-6 md:p-8">
            <svg viewBox="0 0 300 180" className="w-full" aria-hidden="true">
              <path
                d="M30 150 C 90 150, 80 60, 150 80 S 230 30, 270 30"
                fill="none"
                stroke="#e9b25c"
                strokeWidth="2"
                strokeDasharray="6 7"
              />
              <circle cx="30" cy="150" r="8" fill="#e9b25c" />
              <circle cx="270" cy="30" r="8" fill="none" stroke="#e9b25c" strokeWidth="3" />
            </svg>
            <figcaption className="mt-4 flex justify-between gap-4 text-sm">
              <span>{t("origen")}</span>
              <span className="text-right">{t("destino")}</span>
            </figcaption>
          </figure>
        </div>
      </header>

      {/* Nuestra historia, como línea de tiempo. */}
      <section aria-labelledby="historia" className="mx-auto w-full max-w-6xl px-6 py-20">
        <h2 id="historia" className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("historia")}</h2>
        <div className="mt-10 grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <ol className="relative space-y-12 border-l-2 border-tierra/30 pl-8">
            {historia.map((s, i) => (
              <li key={s.titulo} className="aparecer relative">
                <span aria-hidden="true" className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-2 border-tierra bg-arena" />
                <p className="font-display text-3xl text-tierra">{anio(s.parrafos.join(" ")) ?? String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 font-display text-2xl md:text-3xl">{s.titulo}</h3>
                {s.parrafos.map((p, j) => (
                  <p key={j} className="mt-4 text-[17px] leading-relaxed">{p}</p>
                ))}
              </li>
            ))}
          </ol>
          {cita && (
            <blockquote className="aparecer self-center border-l-4 border-ocre pl-6 font-display text-3xl italic leading-snug md:text-4xl lg:pl-10">
              “{cita}”
            </blockquote>
          )}
        </div>
      </section>

      {/* La galería hoy: la estantería de canastas, a todo el ancho. */}
      <div className="relative aspect-[4/3] w-full bg-tarjeta md:aspect-[21/9]">
        <Image src="/galeria/estanteria.webp" alt={g("alt_estanteria")} fill sizes="100vw" className="object-cover" />
      </div>

      {/* Cómo trabajamos: cuatro compromisos. */}
      <section aria-labelledby="trabajamos" className="bg-tarjeta">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 id="trabajamos" className="font-display text-3xl md:text-5xl">{trabajamos.titulo}</h2>
          <ol className="mt-12 grid gap-px bg-jagua/15 sm:grid-cols-2">
            {(trabajamos.lista ?? []).map((x, i) => (
              <li key={x.texto} className="aparecer bg-tarjeta p-8 md:p-10">
                <span className="font-display text-4xl text-tierra">{String(i + 1).padStart(2, "0")}</span>
                {x.lead && <h3 className="mt-4 font-display text-2xl leading-snug">{x.lead}</h3>}
                <p className="mt-3 text-[17px] leading-relaxed text-texto-suave">{x.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Lo que significa tu compra. */}
      <TuCompra locale={locale} puntos={false} />

      {/* El libro. */}
      <section aria-labelledby="libro" className="bg-tierra text-arena">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-[16rem_1fr]">
          <div aria-hidden="true" className="patron mx-auto flex aspect-[3/4] w-48 -rotate-3 items-end p-4 shadow-2xl md:w-full">
            <p className="bg-jagua/90 p-4 font-display text-xl italic leading-tight text-ocre">The Best Baskets in the World</p>
          </div>
          <div>
            <h2 id="libro" className="font-display text-3xl md:text-5xl">{libro.titulo}</h2>
            {libro.parrafos.map((p, j) => (
              <p key={j} className="mt-5 max-w-2xl text-lg leading-relaxed text-tarjeta">{p}</p>
            ))}
            {mejores && (
              <Link href={`/${locale}/descubre/${mejores.slug}`} className="mt-8 inline-block font-semibold text-ocre underline underline-offset-4">
                {mejores.titulo} →
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Las tejedoras: espacio reservado hasta tener su permiso. */}
      <section aria-labelledby="tejedoras" className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid overflow-hidden border-2 border-dashed border-jagua/30 md:grid-cols-[1fr_14rem]">
          <div className="p-8 md:p-12">
            <h2 id="tejedoras" className="font-display text-3xl md:text-4xl">{tejedoras.titulo}</h2>
            {tejedoras.parrafos.map((p, j) => (
              <p key={j} className="mt-4 max-w-2xl text-lg leading-relaxed text-texto-suave">{p}</p>
            ))}
            {mujeres && (
              <Link href={`/${locale}/descubre/${mujeres.slug}`} className="mt-6 inline-block font-semibold text-tierra underline underline-offset-4">
                {mujeres.titulo} →
              </Link>
            )}
          </div>
          <div aria-hidden="true" className="patron hidden md:block" />
        </div>
      </section>

      {/* Cierre: venir a la tienda o escribir. */}
      <section className="bg-jagua text-arena">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl md:text-4xl">{inicio("cierre_titulo")}</h2>
            <p className="mt-4 text-lg text-tarjeta">{inicio("cierre_texto")}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link href={`/${locale}/visitanos`} className="bg-ocre px-6 py-3 text-center font-semibold text-jagua hover:bg-arena">
              {t("boton")}
            </Link>
            <a href="https://wa.me/50766590759" className="border border-arena/40 px-6 py-3 text-center font-semibold hover:bg-arena/10">
              {t("escribenos")}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
