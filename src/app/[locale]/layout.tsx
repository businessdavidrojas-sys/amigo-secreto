import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Fraunces, Inter } from "next/font/google";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Encabezado from "@/components/Encabezado";
import PiePagina from "@/components/PiePagina";
import { urlSitio, vistaPrevia } from "@/lib/sitio";
import "../globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: "normal" });
// La cursiva de Fraunces solo aparece más abajo (citas, títulos con énfasis):
// se declara aparte para que no se precargue junto con la portada.
const frauncesCursiva = Fraunces({ variable: "--font-fraunces-cursiva", subsets: ["latin"], style: "italic", preload: false });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Serif fina para la portada del Inicio y «Aprende a mirar una canasta». Solo
// el peso 300 (normal y cursiva): menos archivos que descargar al abrir.
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: "300", style: ["normal", "italic"] });

// Genera /es y /en como páginas estáticas.
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// Título y descripción por defecto; cada página puede reemplazarlos.
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const sitio = await getTranslations({ locale, namespace: "sitio" });
  const inicio = await getTranslations({ locale, namespace: "inicio" });
  return {
    metadataBase: new URL(urlSitio()),
    title: sitio("nombre"),
    description: inicio("texto"),
    openGraph: await vistaPrevia(locale, { titulo: sitio("nombre"), descripcion: inicio("texto") }),
    twitter: { card: "summary_large_image" },
  };
}

// Layout raíz de cada idioma: aquí viven <html> y <body>.
export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);

  return (
    <html lang={locale} className={`${fraunces.variable} ${frauncesCursiva.variable} ${inter.variable} ${cormorant.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Encabezado locale={locale} />
        <div className="flex flex-1 flex-col">{children}</div>
        <PiePagina />
      </body>
    </html>
  );
}
