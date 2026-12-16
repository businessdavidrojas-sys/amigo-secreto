"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";

// En el Inicio, el encabezado es transparente sobre la portada y toma su fondo
// al bajar. En las demás páginas se ve siempre igual.
export default function MarcoEncabezado({ className, children }: { className: string; children: ReactNode }) {
  const inicio = /^\/(es|en)\/?$/.test(usePathname());
  const [arriba, setArriba] = useState(true);

  useEffect(() => {
    if (!inicio) return;
    const medir = () => setArriba(window.scrollY < window.innerHeight * 0.75 - 72);
    medir();
    window.addEventListener("scroll", medir, { passive: true });
    return () => window.removeEventListener("scroll", medir);
  }, [inicio]);

  return (
    <header className={className} data-transparente={inicio && arriba ? "" : undefined}>
      {children}
    </header>
  );
}
