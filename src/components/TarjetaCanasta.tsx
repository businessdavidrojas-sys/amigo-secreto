import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { recorteDe } from "@/lib/recortes";

export type TarjetaCanastaDatos = {
  slug: string;
  nombre: string;
  tejedora?: string | null;
  etnia: "wounaan" | "embera" | null;
  altoCm?: number | null;
  diametroCm?: number | null;
  fotoUrl?: string | null;
  fotoUrl2?: string | null;
  estado: "disponible" | "reservada" | "vendida";
  diseno?: "geometrico" | "figurativo" | "mixto" | null;
};

// Paneles de color cálido detrás de cada canasta recortada, como en una vitrina.
export const TONOS = ["#ebc37e", "#e2ab8e", "#d3cdaf", "#d8b38f", "#e6bb9a"];
export function tonoDe(slug: string) {
  let h = 0;
  for (const ch of slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TONOS[h % TONOS.length];
}

// Tarjeta de una canasta en la cuadrícula. Los datos llegarán desde Supabase.
export default async function TarjetaCanasta({
  datos,
  locale,
  nivel = "h3",
  // Ancho de la foto en pantalla, para que el navegador baje el tamaño justo.
  // Por defecto: tira deslizable en el celular (78 %), tres columnas en escritorio.
  sizes = "(min-width: 768px) 33vw, (min-width: 640px) 45vw, 78vw",
}: {
  datos: TarjetaCanastaDatos;
  locale: string;
  nivel?: "h2" | "h3";
  sizes?: string;
}) {
  const t = await getTranslations("tarjeta");
  const v = await getTranslations("valores");
  const Titulo = nivel;
  const recorte = datos.fotoUrl ? recorteDe(datos.slug) : null;
  const medidas =
    datos.altoCm && datos.diametroCm ? `${datos.altoCm} × ${datos.diametroCm} cm` : null;

  return (
    <Link href={`/${locale}/coleccion/${datos.slug}`} className="aparecer group block">
      <div className="relative aspect-square overflow-hidden" style={{ backgroundColor: tonoDe(datos.slug) }}>
        {recorte ? (
          // La canasta recortada, sin teñir, con su sombra sobre el panel.
          <div className={`absolute inset-[9%] transition duration-500 group-hover:scale-[1.04] ${datos.fotoUrl2 ? "group-hover:opacity-0" : ""}`}>
            <Image
              src={recorte}
              alt={datos.nombre}
              fill
              sizes={sizes}
              className="object-contain drop-shadow-[0_14px_16px_rgba(58,26,12,0.28)]"
            />
          </div>
        ) : datos.fotoUrl ? (
          <Image
            src={datos.fotoUrl}
            alt={datos.nombre}
            fill
            sizes={sizes}
            className={`object-cover transition duration-500 group-hover:scale-[1.04] ${datos.fotoUrl2 ? "group-hover:opacity-0" : ""}`}
          />
        ) : (
          <div className="patron flex h-full items-end p-5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">
              {datos.etnia && v(datos.etnia)}
            </span>
          </div>
        )}
        {/* Segunda foto al pasar el cursor, si la pieza tiene más de una. */}
        {datos.fotoUrl && datos.fotoUrl2 && (
          <Image
            src={datos.fotoUrl2}
            alt=""
            fill
            sizes={sizes}
            className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        )}
        {datos.estado !== "disponible" && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-widest ${
              datos.estado === "vendida" ? "bg-jagua text-arena" : "bg-ocre text-jagua"
            }`}
          >
            {t(datos.estado)}
          </span>
        )}
      </div>
      <Titulo className="mt-3 font-display text-lg leading-snug sm:mt-4 sm:text-xl">{datos.nombre}</Titulo>
      <p className="mt-1 text-sm text-texto-suave">
        {[datos.tejedora, datos.etnia && v(datos.etnia), medidas].filter(Boolean).join(" · ") || (datos.diseno && v(datos.diseno))}
      </p>
    </Link>
  );
}
