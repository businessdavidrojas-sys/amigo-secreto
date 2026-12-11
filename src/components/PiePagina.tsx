import { getTranslations } from "next-intl/server";

// Pie de página con contacto y datos de la galería, en todas las páginas.
export default async function PiePagina() {
  const t = await getTranslations("pie");

  return (
    <footer className="mt-24 border-t border-jagua/20">
      <div className="mx-auto max-w-6xl space-y-2 px-6 py-10 text-sm text-texto-suave">
        <p>{t("linea1")}</p>
        <p>{t("linea2")}</p>
        <p>{t("linea3")}</p>
        <p className="pt-2">{t("nota")}</p>
        <p>{t("derechos")}</p>
      </div>
    </footer>
  );
}
