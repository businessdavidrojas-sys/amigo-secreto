import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { PAGINAS_LEGALES } from "@/content/legal";
import BotonWhatsApp from "./BotonWhatsApp";

// Pie de página con contacto y datos de la galería, en todas las páginas.
// El botón fijo de WhatsApp vive aquí para quedar dentro de una zona de la página.
export default async function PiePagina() {
  const t = await getTranslations("pie");
  const c = await getTranslations("contacto");
  const l = await getTranslations("legal");
  const locale = await getLocale();

  return (
    <footer className="border-t border-jagua/20">
      <div className="mx-auto max-w-6xl space-y-2 px-6 pb-28 pt-10 text-sm text-texto-suave md:pb-10">
        <p>{t("linea1")}</p>
        <p>{t("linea2")}</p>
        <p>
          <a href="https://wa.me/50766590759" className="underline underline-offset-4 hover:text-tierra">
            {c("whatsapp")}
          </a>{" "}
          ·{" "}
          <a href="https://www.instagram.com/galeriadearteindigena/" className="underline underline-offset-4 hover:text-tierra">
            {t("instagram")}
          </a>{" "}
          ·{" "}
          <a href="mailto:panama_business@hotmail.com" className="underline underline-offset-4 hover:text-tierra">
            panama_business@hotmail.com
          </a>
        </p>
        <p className="pt-2">{t("nota")}</p>
        <p>{t("derechos")}</p>
        <nav aria-label={l("enlaces")} className="pt-3">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {PAGINAS_LEGALES.map((x) => (
              <li key={x.slug}>
                <Link href={`/${locale}/legal/${x.slug}`} className="underline underline-offset-4 hover:text-tierra">
                  {l(x.slug)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <BotonWhatsApp />
    </footer>
  );
}
