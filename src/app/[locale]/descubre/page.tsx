import Link from "next/link";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { temas } from "@/content/contenido";

export const metadata: Metadata = {
  title: "Todo sobre las canastas del Darién · Descubre",
  description:
    "Cómo se tejen, de qué están hechas y cómo reconocer una canasta Wounaan o Emberá excepcional.",
};

export default async function Descubre({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">Descubre</p>
      <h1 className="mt-4 font-display text-5xl">Aprende a mirar una canasta</h1>

      <ol className="mt-14 grid gap-6 md:grid-cols-2">
        {temas.map((tema, i) => (
          <li key={tema.slug}>
            <Link href={`/${locale}/descubre/${tema.slug}`} className="block h-full bg-tarjeta p-7 hover:bg-[#dfd0b2]">
              <span className="text-sm font-semibold text-tierra">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="mt-2 font-display text-2xl leading-snug">{tema.titulo}</h2>
              <p className="mt-3 text-texto-suave">{tema.bajada}</p>
            </Link>
          </li>
        ))}
      </ol>
    </main>
  );
}
