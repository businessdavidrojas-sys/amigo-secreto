import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { visitanos } from "@/content/contenido";

export const metadata: Metadata = {
  title: "Visítanos en el Casco Antiguo, Panamá",
  description:
    "Dirección, horario y contacto de la Galería de Artes Indígenas. Ven a ver las canastas en persona.",
};

export default async function Visitanos({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-16">
      <h1 className="font-display text-5xl leading-tight">{visitanos.titulo}</h1>
      <p className="mt-6 max-w-2xl text-lg text-texto-suave">{visitanos.texto}</p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <dl className="divide-y divide-jagua/15 border-y border-jagua/15">
          {visitanos.datos.map((d) => (
            <div key={d.dato} className="grid grid-cols-[7rem_1fr] gap-4 py-4">
              <dt className="font-semibold">{d.dato}</dt>
              <dd className="text-texto-suave">{d.texto}</dd>
            </div>
          ))}
        </dl>

        <div>
          <iframe
            title="Mapa de la Galería de Artes Indígenas"
            src={visitanos.mapaUrl}
            className="h-80 w-full border-0 bg-tarjeta"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={visitanos.mapaEnlace} className="mt-3 inline-block text-sm font-semibold text-tierra underline underline-offset-4">
            Ver en Google Maps
          </a>
        </div>
      </div>

      <div className="mt-16 bg-tarjeta p-8">
        <p className="text-lg">{visitanos.lejos}</p>
      </div>
    </main>
  );
}
