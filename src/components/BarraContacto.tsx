import { getTranslations } from "next-intl/server";

// Franja de contacto, arriba de todas las páginas. El WhatsApp es un enlace.
export default async function BarraContacto() {
  const t = await getTranslations("contacto");

  return (
    <aside aria-label={t("etiqueta")} className="bg-jagua text-arena text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-1 px-6 py-2.5">
        <span>
          {t("ubicacion")} · {t("horario")}
        </span>
        <a href="https://wa.me/50766590759" className="hover:text-ocre">
          {t("whatsapp")}
        </a>
      </div>
    </aside>
  );
}
