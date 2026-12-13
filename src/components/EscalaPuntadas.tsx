// Escala visual de puntadas por pulgada: cada raya es una puntada dentro de
// una pulgada dibujada a escala. Las cifras son las del artículo (30, 60, 100).
export default function EscalaPuntadas({
  titulo,
  nota,
  filas,
}: {
  titulo: string;
  nota: string;
  filas: { n: number; etiqueta: string; cantidad: string }[];
}) {
  return (
    <figure className="mt-8 bg-jagua p-6 text-arena md:p-8">
      <figcaption className="font-display text-xl md:text-2xl">{titulo}</figcaption>
      <div className="mt-6 space-y-5">
        {filas.map((f) => (
          <div key={f.n} className="grid items-center gap-x-6 gap-y-2 sm:grid-cols-[11rem_1fr]">
            <p className="text-sm">
              <span className="block text-tarjeta">{f.etiqueta}</span>
              <span className="font-display text-lg text-ocre">{f.cantidad}</span>
            </p>
            <svg viewBox="0 0 300 36" className="h-9 w-full max-w-[300px]" aria-hidden="true" preserveAspectRatio="none">
              <rect x="0" y="0" width="300" height="36" fill="#e8dcc4" />
              {Array.from({ length: f.n }, (_, i) => {
                const x = ((i + 0.5) * 300) / f.n;
                return <line key={i} x1={x} x2={x} y1="4" y2="32" stroke="#7a2e12" strokeWidth={Math.max(0.8, 150 / f.n / 1.6)} />;
              })}
            </svg>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-tarjeta">{nota}</p>
    </figure>
  );
}
