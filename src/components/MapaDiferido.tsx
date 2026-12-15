"use client";

import { useState } from "react";

// Mapa de Google que solo se carga cuando la persona lo pide: antes de pulsar
// no se conecta nada con Google (ni cookies ni IP). No se recuerda la decisión,
// así que en cada visita hay que volver a pulsar.
export default function MapaDiferido({
  src,
  titulo,
  aviso,
  boton,
  politica,
  politicaHref,
}: {
  src: string;
  titulo: string;
  aviso: string;
  boton: string;
  politica: string;
  politicaHref: string;
}) {
  const [cargar, setCargar] = useState(false);

  if (cargar) {
    return (
      <iframe
        title={titulo}
        src={src}
        className="min-h-80 w-full flex-1 border-0 bg-arena"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }

  return (
    <div className="flex min-h-80 flex-1 flex-col items-start justify-center gap-4 bg-arena p-6">
      <p className="max-w-sm text-[15px]">{aviso}</p>
      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => setCargar(true)} className="bg-tierra px-5 py-3 font-semibold text-arena hover:bg-jagua">
          {boton}
        </button>
        <a href={politicaHref} className="text-sm font-semibold text-tierra underline underline-offset-4">
          {politica}
        </a>
      </div>
    </div>
  );
}
