import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { routing } from "./routing";
import es from "../../messages/es.json";

type Mensajes = Record<string, unknown>;

// Mezcla dos niveles: lo que falta en el idioma pedido sale en español.
function mezclar(base: Mensajes, sobre: Mensajes): Mensajes {
  const salida: Mensajes = { ...base };
  for (const clave of Object.keys(sobre)) {
    const a = base[clave];
    const b = sobre[clave];
    salida[clave] =
      a && b && typeof a === "object" && typeof b === "object"
        ? mezclar(a as Mensajes, b as Mensajes)
        : b;
  }
  return salida;
}

// Para cada petición carga el archivo de textos del idioma pedido.
export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const mensajes = (await import(`../../messages/${locale}.json`)).default;

  return {
    locale,
    messages: locale === "es" ? mensajes : mezclar(es, mensajes),
  };
});
