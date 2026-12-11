import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function Inicio({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("sitio");

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-24">
      <h1 className="font-display text-5xl">{t("nombre")}</h1>
    </main>
  );
}
