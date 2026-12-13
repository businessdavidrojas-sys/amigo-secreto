"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// Fotos de la ficha. Con el ratón, la foto se amplía donde está el cursor para
// ver la puntada; al tocar o hacer clic se abre a pantalla completa.
export default function GaleriaFicha({
  fotos,
  alt,
  pista,
  cerrar,
}: {
  fotos: string[];
  alt: string;
  pista: string;
  cerrar: string;
}) {
  const [actual, setActual] = useState(0);
  const [origen, setOrigen] = useState<string | null>(null);
  const [abierta, setAbierta] = useState(false);
  const inicioX = useRef<number | null>(null);
  const deslizo = useRef(false);
  const mover = (paso: number) => setActual((a) => (a + paso + fotos.length) % fotos.length);

  // Pantalla completa: Esc cierra y la página de fondo no se desplaza.
  useEffect(() => {
    if (!abierta) return;
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAbierta(false);
    };
    document.addEventListener("keydown", alTeclear);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", alTeclear);
      document.body.style.overflow = "";
    };
  }, [abierta]);

  if (fotos.length === 0) return <div aria-hidden="true" className="patron aspect-square" />;
  const foto = fotos[actual];

  return (
    <div>
      <button
        type="button"
        onClick={() => {
          // Tras deslizar con el dedo no se abre la pantalla completa.
          if (deslizo.current) {
            deslizo.current = false;
            return;
          }
          setAbierta(true);
        }}
        onTouchStart={(e) => {
          inicioX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (inicioX.current === null || fotos.length < 2) return;
          const dx = e.changedTouches[0].clientX - inicioX.current;
          inicioX.current = null;
          if (Math.abs(dx) > 40) {
            deslizo.current = true;
            mover(dx < 0 ? 1 : -1);
          }
        }}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const r = e.currentTarget.getBoundingClientRect();
          setOrigen(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
        }}
        onPointerLeave={() => setOrigen(null)}
        className="relative block aspect-square w-full cursor-zoom-in overflow-hidden bg-tarjeta"
      >
        <Image
          src={foto}
          alt={alt}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="object-cover transition-transform duration-200 ease-out"
          style={origen ? { transform: "scale(2.2)", transformOrigin: origen } : undefined}
        />
      </button>
      {fotos.length > 1 && (
        <div className="mt-3 flex justify-center gap-2 md:hidden" aria-hidden="true">
          {fotos.map((url, i) => (
            <span key={url} className={`h-1.5 w-6 ${i === actual ? "bg-tierra" : "bg-jagua/20"}`} />
          ))}
        </div>
      )}
      <p className="mt-2 text-sm text-texto-suave">{pista}</p>

      {fotos.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {fotos.map((url, i) => (
            <button
              key={url}
              type="button"
              onClick={() => setActual(i)}
              aria-current={i === actual ? "true" : undefined}
              aria-label={`${alt} ${i + 1}`}
              className={`relative aspect-square bg-tarjeta outline-offset-2 ${
                i === actual ? "outline-2 outline-tierra" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={url} alt="" fill sizes="25vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {abierta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setAbierta(false)}
          className="fixed inset-0 z-50 bg-jagua"
        >
          <button
            type="button"
            onClick={() => setAbierta(false)}
            className="fixed right-4 top-4 z-10 bg-arena px-4 py-2 font-semibold text-jagua"
          >
            {cerrar}
          </button>
          {/* En el celular se puede ampliar más con dos dedos. */}
          <div className="relative mx-auto h-dvh w-full max-w-5xl">
            <Image src={foto} alt={alt} fill sizes="100vw" quality={90} className="object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}
