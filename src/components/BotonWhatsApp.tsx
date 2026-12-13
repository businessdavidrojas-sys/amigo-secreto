import { getTranslations } from "next-intl/server";

const WHATSAPP = "https://wa.me/50766590759";

// Botón fijo de WhatsApp, solo en el celular: es la forma de comprar del sitio.
export default async function BotonWhatsApp() {
  const t = await getTranslations("inicio");

  return (
    <a
      href={WHATSAPP}
      aria-label={t("escribenos")}
      className="boton-whatsapp-fijo fixed bottom-4 right-4 z-40 flex items-center gap-2 bg-tierra px-4 py-3 font-semibold text-arena shadow-lg shadow-jagua/30 md:hidden"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinejoin="round" d="M4 20l1.3-3.9A8 8 0 1 1 8 18.7L4 20z" />
      </svg>
      WhatsApp
    </a>
  );
}
