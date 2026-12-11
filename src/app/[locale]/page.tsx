import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Inicio({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sitio = await getTranslations("sitio");
  const menu = await getTranslations("menu");

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-2xl">{sitio("nombre")}</h1>
      <nav className="flex flex-wrap gap-4">
        <span>{menu("inicio")}</span>
        <span>{menu("coleccion")}</span>
        <span>{menu("descubre")}</span>
        <span>{menu("nosotros")}</span>
        <span>{menu("visitanos")}</span>
      </nav>
    </main>
  );
}
