"use client";

import { useRef } from "react";

// Tira deslizable con flechas: en el celular se pasa con el dedo; en
// escritorio, con las flechas o el trackpad. Sin dependencias.
export default function Carrusel({
  children,
  etiqueta,
  anterior,
  siguiente,
}: {
  children: React.ReactNode;
  etiqueta: string;
  anterior: string;
  siguiente: string;
}) {
  const pista = useRef<HTMLUListElement>(null);
  const mover = (dir: 1 | -1) => {
    const el = pista.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carrusel" aria-label={etiqueta}>
      <div className="mb-6 hidden justify-end gap-2 md:flex">
        {[
          { dir: -1 as const, texto: anterior, d: "M15 18l-6-6 6-6" },
          { dir: 1 as const, texto: siguiente, d: "M9 18l6-6-6-6" },
        ].map((b) => (
          <button
            key={b.dir}
            type="button"
            onClick={() => mover(b.dir)}
            aria-label={b.texto}
            className="grid h-11 w-11 place-items-center border border-jagua/30 transition-colors hover:bg-jagua hover:text-arena"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d={b.d} />
            </svg>
          </button>
        ))}
      </div>
      <ul
        ref={pista}
        className="-mx-6 flex snap-x snap-mandatory scroll-px-6 md:scroll-px-0 gap-5 overflow-x-auto scroll-smooth px-6 pb-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
