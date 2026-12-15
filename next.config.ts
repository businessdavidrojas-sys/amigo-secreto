import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Canastas renombradas al revisar las fotos: las direcciones viejas siguen llevando a su ficha.
  async redirects() {
    const renombradas: [string, string][] = [
      ["aguilas-harpias", "murcielagos-cafe-y-negro"],
      ["peces-cafe-y-negro", "murcielagos-cafe-y-negro"],
      ["aves-silvestres", "peces-azul-y-cafe"],
      ["palmera-y-tapires", "flores-y-hojas"],
      ["plato-bajo-negro-crema-vino", "plana-negro-crema-y-vino"],
    ];
    return renombradas.map(([viejo, nuevo]) => ({
      source: `/:locale(es|en)/coleccion/${viejo}`,
      destination: `/:locale/coleccion/${nuevo}`,
      permanent: true,
    }));
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Fotos de canastas y tejedoras: Supabase Storage.
  images: {
    // AVIF primero: fotos más livianas en navegadores modernos.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
