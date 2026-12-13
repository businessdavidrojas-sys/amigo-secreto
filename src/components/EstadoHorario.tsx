"use client";

import { useEffect, useState } from "react";

// "Abierto ahora" o "Cerrado ahora" según la hora de Panamá
// (todos los días de 9:00 a. m. a 7:00 p. m.). Se calcula en el navegador,
// así que no se muestra hasta que la página carga.
export default function EstadoHorario({ abierto, cerrado }: { abierto: string; cerrado: string }) {
  const [abiertoAhora, setAbiertoAhora] = useState<boolean | null>(null);

  useEffect(() => {
    const revisar = () => {
      const hora = Number(
        new Intl.DateTimeFormat("en-US", { hour: "numeric", hourCycle: "h23", timeZone: "America/Panama" }).format(new Date()),
      );
      setAbiertoAhora(hora >= 9 && hora < 19);
    };
    revisar();
    const id = setInterval(revisar, 60_000);
    return () => clearInterval(id);
  }, []);

  if (abiertoAhora === null) return null;
  return (
    <p className="inline-flex items-center gap-2 text-sm font-semibold">
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${abiertoAhora ? "bg-[#3f9b5a]" : "bg-texto-suave"}`} />
      {abiertoAhora ? abierto : cerrado}
    </p>
  );
}
