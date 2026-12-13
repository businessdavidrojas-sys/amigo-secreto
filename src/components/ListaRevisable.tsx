"use client";

import { useState } from "react";
import type { Lista as ListaDatos } from "@/content/contenido";

// Lista con casillas para revisar una canasta punto por punto, con contador.
export default function ListaRevisable({ items, contador }: { items: ListaDatos; contador: string }) {
  const [marcados, setMarcados] = useState<boolean[]>(() => items.map(() => false));
  const n = marcados.filter(Boolean).length;

  return (
    <div className="mt-4">
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i}>
            <label className="flex cursor-pointer gap-3 p-2 -mx-2 hover:bg-tarjeta/70">
              <input
                type="checkbox"
                checked={marcados[i]}
                onChange={() => setMarcados((m) => m.map((v, j) => (j === i ? !v : v)))}
                className="mt-1 h-5 w-5 shrink-0 accent-[#7a2e12]"
              />
              <span className={marcados[i] ? "text-texto-suave" : ""}>
                {item.lead && <strong className="font-semibold">{item.lead} </strong>}
                {item.texto}
              </span>
            </label>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-3 text-sm font-semibold text-tierra">
        {contador.replace("{n}", String(n)).replace("{total}", String(items.length))}
      </p>
    </div>
  );
}
