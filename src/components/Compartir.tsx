"use client";

import { useState } from "react";

// Compartir la pieza: en el celular abre el menú del sistema (WhatsApp, etc.);
// en escritorio copia el enlace.
export default function Compartir({ titulo, texto, copiado }: { titulo: string; texto: string; copiado: string }) {
  const [ok, setOk] = useState(false);

  return (
    <button
      type="button"
      onClick={async () => {
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title: titulo, url });
          } catch {
            // La persona cerró el menú: no hay nada que hacer.
          }
          return;
        }
        await navigator.clipboard?.writeText(url);
        setOk(true);
        setTimeout(() => setOk(false), 2000);
      }}
      className="inline-flex items-center gap-2 text-sm font-semibold text-tierra hover:underline"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7M12 3v12M7 8l5-5 5 5" />
      </svg>
      <span aria-live="polite">{ok ? copiado : texto}</span>
    </button>
  );
}
