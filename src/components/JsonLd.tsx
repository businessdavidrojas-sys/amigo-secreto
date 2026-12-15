// Datos estructurados (schema.org) para buscadores, en una etiqueta JSON-LD.
// "<" va escapado: un texto con "</script>" no puede cerrar la etiqueta.
export default function JsonLd({ datos }: { datos: object }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />
  );
}
