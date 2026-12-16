"use client";

import { useEffect, useState, type ReactNode } from "react";

// Muestra su contenido solo cuando la página ya terminó de cargar (y el
// navegador está libre). Para las fotos de la portada que salen más tarde:
// así no compiten con la primera.
export default function Diferido({ children }: { children: ReactNode }) {
  const [listo, setListo] = useState(false);

  useEffect(() => {
    const mostrar = () => {
      if ("requestIdleCallback" in window) window.requestIdleCallback(() => setListo(true), { timeout: 2500 });
      else setTimeout(() => setListo(true), 300);
    };
    if (document.readyState === "complete") mostrar();
    else window.addEventListener("load", mostrar, { once: true });
    return () => window.removeEventListener("load", mostrar);
  }, []);

  return listo ? children : null;
}
