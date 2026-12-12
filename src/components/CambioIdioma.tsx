"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routing } from "@/i18n/routing";

// Enlaces a los otros idiomas que llevan a la misma página, no a la portada.
export default function CambioIdioma({ locale }: { locale: string }) {
  const ruta = usePathname(); // p. ej. /es/coleccion/prueba-01
  const resto = ruta.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "";
  const otros = routing.locales.filter((l) => l !== locale);

  return (
    <>
      {otros.map((l) => (
        <Link
          key={l}
          href={`/${l}${resto}`}
          hrefLang={l}
          className="text-sm font-semibold uppercase tracking-wider text-tierra"
        >
          {l}
        </Link>
      ))}
    </>
  );
}
