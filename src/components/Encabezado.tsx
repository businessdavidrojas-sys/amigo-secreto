import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import MenuMovil from "./MenuMovil";

type Ruta = "" | "/coleccion" | "/descubre" | "/nosotros" | "/visitanos";

// Encabezado del sitio: nombre, menú de escritorio, menú móvil y cambio de idioma.
// Los enlaces llevan el idioma en la ruta: /es/coleccion, /en/coleccion.
export default async function Encabezado({ locale }: { locale: string }) {
  const t = await getTranslations("menu");
  const sitio = await getTranslations("sitio");

  const rutas: { ruta: Ruta; texto: string }[] = [
    { ruta: "", texto: t("inicio") },
    { ruta: "/coleccion", texto: t("coleccion") },
    { ruta: "/descubre", texto: t("descubre") },
    { ruta: "/nosotros", texto: t("nosotros") },
    { ruta: "/visitanos", texto: t("visitanos") },
  ];
  const enlaces = rutas.map((r) => ({ href: `/${locale}${r.ruta}`, texto: r.texto }));
  const otros = routing.locales.filter((l) => l !== locale);

  return (
    <header className="border-b border-jagua/20">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-6">
        <Link href={`/${locale}`} className="font-display text-xl">
          {sitio("nombre")}
        </Link>

        <div className="flex items-center gap-6">
          <nav aria-label={t("principal")} className="hidden gap-6 text-[15px] md:flex">
            {enlaces.map((e) => (
              <Link key={e.href} href={e.href} className="hover:text-tierra">
                {e.texto}
              </Link>
            ))}
          </nav>

          {otros.map((l) => (
            <Link
              key={l}
              href={`/${l}`}
              hrefLang={l}
              className="text-sm font-semibold uppercase tracking-wider text-tierra"
            >
              {l}
            </Link>
          ))}

          <MenuMovil enlaces={enlaces} abrir={t("abrir")} cerrar={t("cerrar")} etiqueta={t("menu_movil")} />
        </div>
      </div>
    </header>
  );
}
