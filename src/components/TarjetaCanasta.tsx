import Image from "next/image";
import Link from "next/link";
import { getTranslations } from "next-intl/server";

export type TarjetaCanastaDatos = {
  slug: string;
  nombre: string;
  tejedora?: string | null;
  etnia: "wounaan" | "embera";
  altoCm?: number | null;
  diametroCm?: number | null;
  fotoUrl?: string | null;
  estado: "disponible" | "reservada" | "vendida";
};

const etniaTexto = { wounaan: "Wounaan", embera: "Emberá" } as const;

// Tarjeta de una canasta en la cuadrícula. Los datos llegarán desde Supabase.
export default async function TarjetaCanasta({
  datos,
  locale,
}: {
  datos: TarjetaCanastaDatos;
  locale: string;
}) {
  const t = await getTranslations("tarjeta");
  const medidas =
    datos.altoCm && datos.diametroCm ? `${datos.altoCm} × ${datos.diametroCm} cm` : null;

  return (
    <Link href={`/${locale}/coleccion/${datos.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-tarjeta">
        {datos.fotoUrl ? (
          <Image
            src={datos.fotoUrl}
            alt={datos.nombre}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="patron flex h-full items-end p-5">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-ocre">
              {etniaTexto[datos.etnia]}
            </span>
          </div>
        )}
      </div>
      <h3 className="mt-4 font-display text-xl">{datos.nombre}</h3>
      <p className="mt-1 text-sm text-texto-suave">
        {[datos.tejedora, etniaTexto[datos.etnia], medidas].filter(Boolean).join(" · ")}
      </p>
      {datos.estado === "vendida" && (
        <span className="mt-2 inline-block text-xs font-semibold uppercase tracking-widest text-tierra">
          {t("vendida")}
        </span>
      )}
    </Link>
  );
}
