import { getTranslations } from "next-intl/server";

// Franja fija de contacto, arriba de todas las páginas.
export default async function BarraContacto() {
  const t = await getTranslations("contacto");

  return (
    <div className="bg-jagua text-arena text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-x-6 gap-y-1 px-6 py-2.5">
        <span>
          {t("ubicacion")} · {t("horario")}
        </span>
        <span>{t("whatsapp")}</span>
      </div>
    </div>
  );
}
