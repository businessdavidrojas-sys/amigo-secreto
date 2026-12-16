"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { routing } from "@/i18n/routing";

// Enlaces a los otros idiomas que llevan a la misma página, no a la portada.
// Al hacer clic se conservan también los filtros de la URL (?etnia=…), que se
// leen en ese momento para no volver dinámica toda la página.
export default function CambioIdioma({ locale }: { locale: string }) {
  const ruta = usePathname(); // p. ej. /es/coleccion/prueba-01
  const router = useRouter();
  const resto = ruta.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "";
  const otros = routing.locales.filter((l) => l !== locale);

  return (
    <>
      {otros.map((l) => {
        const destino = `/${l}${resto}`;
        return (
          <Link
            key={l}
            href={destino}
            hrefLang={l}
            onClick={(e) => {
              const consulta = window.location.search;
              if (!consulta || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
              e.preventDefault();
              router.push(destino + consulta);
            }}
            className="enlace-menu text-sm font-semibold uppercase tracking-wider text-tierra"
          >
            {l}
          </Link>
        );
      })}
    </>
  );
}
