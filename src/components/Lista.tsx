import type { Lista as ListaDatos } from "@/content/contenido";

// Lista con negrita opcional al inicio de cada punto.
export default function Lista({ items }: { items: ListaDatos }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-tierra" />
          <span>
            {item.lead && <strong className="font-semibold">{item.lead} </strong>}
            {item.texto}
          </span>
        </li>
      ))}
    </ul>
  );
}
