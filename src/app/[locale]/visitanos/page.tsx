import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import EstadoHorario from "@/components/EstadoHorario";
import JsonLd from "@/components/JsonLd";
import MapaDiferido from "@/components/MapaDiferido";
import { contenidoPara } from "@/content/contenido";
import { datosGaleria, metadatosPagina } from "@/lib/sitio";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "visitanos" });
  return metadatosPagina(locale, "/visitanos", { titulo: t("meta_titulo"), descripcion: t("meta_texto") });
}

const WHATSAPP = "https://wa.me/50766590759";
const INSTAGRAM = "https://www.instagram.com/galeriadearteindigena/";

// Enlace para los datos de contacto: WhatsApp, correo e Instagram.
const enlaceDe = (texto: string) =>
  texto.startsWith("+507") ? WHATSAPP : texto.includes("@") && !texto.startsWith("@") ? `mailto:${texto}` : texto.startsWith("@") ? INSTAGRAM : null;

// Un ícono por dato, en el mismo orden que visitanos.datos.
const ICONOS = [
  "M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z", // dirección
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2", // horario
  "M4 20l1.3-3.9A8 8 0 1 1 8 19l-4 1Z", // whatsapp
  "M3 6h18v12H3zM3 7l9 6 9-6", // correo
  "M4 4h16v16H4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 7h.01", // instagram
  "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm10 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z", // envíos
  "M4 5h9v7H8l-4 3V5Zm7 10h5l4 3v-9h-4", // idiomas
];

export default async function Visitanos({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("visitanos");
  const descubre = await getTranslations("descubre");
  const inicio = await getTranslations("inicio");
  const g = await getTranslations("galeria");
  const { visitanos, temas } = contenidoPara(locale);
  const lecturas = ["guia-del-coleccionista", "como-se-teje-una-hosig-di"]
    .map((s) => temas.find((x) => x.slug === s))
    .filter((x) => x !== undefined);

  return (
    <main className="flex-1">
      <JsonLd datos={datosGaleria(locale, t("meta_texto"), visitanos.mapaEnlace)} />
      {/* Portada: invitación, estado del horario, las dos acciones y la fachada para reconocerla al llegar. */}
      <header className="mx-auto grid w-full max-w-6xl gap-10 px-6 pb-14 pt-16 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-14">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-tierra">{t("antetitulo")}</p>
          <h1 className="mt-4 max-w-4xl font-display text-4xl leading-tight md:text-5xl lg:text-6xl">{visitanos.titulo}</h1>
          <p className="mt-6 max-w-2xl text-lg text-texto-suave">{visitanos.texto}</p>
          <div className="mt-6 min-h-6">
            <EstadoHorario abierto={t("abierto")} cerrado={t("cerrado")} />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={visitanos.mapaEnlace} className="bg-tierra px-6 py-3 text-center font-semibold text-arena hover:bg-jagua">
              {t("como_llegar")} →
            </a>
            <a href={WHATSAPP} className="border border-jagua/40 px-6 py-3 text-center font-semibold hover:bg-tarjeta">
              {t("whatsapp")}
            </a>
          </div>
        </div>
        <figure>
          <div className="relative aspect-[4/3] overflow-hidden bg-tarjeta">
            <Image
              src="/galeria/fachada.webp"
              alt={g("alt_fachada")}
              fill
              preload
              sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 text-sm text-texto-suave">{g("fachada_pie")}</figcaption>
        </figure>
      </header>

      {/* Datos y mapa. */}
      <section aria-labelledby="datos" className="bg-tarjeta">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 xl:grid-cols-[1.25fr_1fr]">
          <div>
            <h2 id="datos" className="font-display text-3xl">{t("datos")}</h2>
            <dl className="mt-8 grid gap-px bg-jagua/15 sm:grid-cols-2">
              {visitanos.datos.map((d, i) => (
                <div
                  key={d.dato}
                  className={`relative min-w-0 bg-tarjeta p-5 pl-14 ${i === visitanos.datos.length - 1 && visitanos.datos.length % 2 === 1 ? "sm:col-span-2" : ""}`}
                >
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-texto-suave">
                    <svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-5 top-5 h-5 w-5 text-tierra" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d={ICONOS[i] ?? ICONOS[0]} />
                    </svg>
                    {d.dato}
                  </dt>
                  <dd className="mt-1 [overflow-wrap:anywhere]">
                    {enlaceDe(d.texto) ? (
                      <a href={enlaceDe(d.texto)!} className="font-semibold underline underline-offset-4 hover:text-tierra">
                        {/* Un correo largo se parte después de la arroba, no en cualquier letra. */}
                        {d.texto.includes("@") && !d.texto.startsWith("@") ? (
                          <>
                            {d.texto.split("@")[0]}@<wbr />
                            {d.texto.split("@")[1]}
                          </>
                        ) : (
                          d.texto
                        )}
                      </a>
                    ) : (
                      d.texto
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="flex flex-col">
            {/* Google Maps solo se carga si la persona lo pide (cookies de terceros). */}
            <MapaDiferido
              src={visitanos.mapaUrl}
              titulo={t("mapa_titulo")}
              aviso={t("mapa_aviso")}
              boton={t("mapa_ver")}
              politica={t("mapa_politica")}
              politicaHref={`/${locale}/legal/cookies`}
            />
            <a href={visitanos.mapaEnlace} className="mt-3 inline-block text-sm font-semibold text-tierra underline underline-offset-4">
              {t("mapa_enlace")}
            </a>
          </div>
        </div>
      </section>

      {/* La galería por dentro: lo que se ve al entrar. */}
      <section aria-labelledby="por-dentro" className="mx-auto w-full max-w-6xl px-6 pt-20">
        <h2 id="por-dentro" className="font-display text-3xl md:text-4xl">{g("por_dentro")}</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:grid-rows-2 md:gap-4">
          {[
            { src: "pasillo", alt: "alt_pasillo", clase: "row-span-2 aspect-[3/4] md:aspect-auto" },
            { src: "mascaras-pared", alt: "alt_mascaras_pared", clase: "aspect-[4/3]" },
            { src: "vitrina", alt: "alt_vitrina", clase: "aspect-[4/3]" },
            { src: "mascaras-interior", alt: "alt_mascaras_interior", clase: "col-span-2 aspect-[4/3] md:col-span-1 md:row-span-2 md:row-start-1 md:col-start-3 md:aspect-auto" },
          ].map((f) => (
            <li key={f.src} className={`aparecer relative overflow-hidden bg-tarjeta ${f.clase}`}>
              <Image
                src={`/galeria/${f.src}.webp`}
                alt={g(f.alt)}
                fill
                sizes="(min-width: 1152px) 370px, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </li>
          ))}
        </ul>
      </section>

      {/* Antes de venir: dos lecturas para mirar mejor las canastas en la tienda. */}
      {lecturas.length > 0 && (
        <section aria-labelledby="antes" className="mx-auto w-full max-w-6xl px-6 py-20">
          <h2 id="antes" className="font-display text-3xl md:text-4xl">{t("antes")}</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {lecturas.map((tema) => (
              <li key={tema.slug} className="aparecer">
                <Link href={`/${locale}/descubre/${tema.slug}`} className="group flex h-full flex-col bg-tarjeta p-7 hover:bg-[#dfd0b2]">
                  <h3 className="font-display text-2xl leading-snug group-hover:underline group-hover:underline-offset-4">{tema.titulo}</h3>
                  <p className="mt-3 text-texto-suave">{tema.bajada}</p>
                  {tema.cifra && (
                    <p className="mt-auto border-t border-jagua/15 pt-4 text-sm">
                      <span className="font-display text-lg text-tierra">{tema.cifra.valor}</span>{" "}
                      <span className="text-texto-suave">{tema.cifra.texto}</span>
                    </p>
                  )}
                  <span className="mt-4 font-semibold text-tierra">{descubre("leer")}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ¿No estás en Panamá? */}
      <section className="bg-jagua text-arena">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl font-display text-2xl leading-snug md:text-3xl">{visitanos.lejos}</p>
          <div className="flex shrink-0 flex-col gap-3">
            <a href={WHATSAPP} className="bg-ocre px-6 py-3 text-center font-semibold text-jagua hover:bg-arena">
              {t("whatsapp")}
            </a>
            <Link href={`/${locale}/coleccion`} className="border border-arena/40 px-6 py-3 text-center font-semibold hover:bg-arena/10">
              {inicio("ver_toda")}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
