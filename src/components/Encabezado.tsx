import Link from "next/link";
import { getTranslations } from "next-intl/server";
import CambioIdioma from "./CambioIdioma";
import MarcoEncabezado from "./MarcoEncabezado";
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

  return (
    <MarcoEncabezado className="encabezado sticky top-0 z-30 border-b border-jagua/15 bg-arena/90 backdrop-blur">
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

          <CambioIdioma locale={locale} />

          <MenuMovil enlaces={enlaces} abrir={t("abrir")} cerrar={t("cerrar")} etiqueta={t("menu_movil")} />
        </div>
      </div>
    </MarcoEncabezado>
  );
}
