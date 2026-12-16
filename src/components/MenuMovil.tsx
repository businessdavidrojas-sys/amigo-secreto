"use client";

import { useState } from "react";
import Link from "next/link";

// Botón "Menú" para celular: despliega los mismos enlaces del menú de escritorio.
export default function MenuMovil({
  enlaces,
  abrir,
  cerrar,
  etiqueta,
}: {
  enlaces: { href: string; texto: string }[];
  abrir: string;
  cerrar: string;
  etiqueta: string;
}) {
  const [abierto, setAbierto] = useState(false);

  return (
    <div className="relative md:hidden">
      <button
        type="button"
        aria-expanded={abierto}
        aria-controls="menu-movil"
        onClick={() => setAbierto((v) => !v)}
        className="border-[1.5px] border-jagua px-3.5 py-2 text-sm font-semibold"
      >
        {abierto ? cerrar : abrir}
      </button>
      {abierto && (
        <nav
          id="menu-movil"
          aria-label={etiqueta}
          className="absolute right-0 top-full z-10 mt-2 flex min-w-56 flex-col border border-jagua/20 bg-tarjeta"
        >
          {enlaces.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              onClick={() => setAbierto(false)}
              className="border-b border-jagua/10 px-4 py-3.5 transition-colors last:border-b-0 hover:bg-arena/70 hover:text-tierra"
            >
              {e.texto}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
