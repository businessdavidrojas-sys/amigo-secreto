import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Antes de cada página: si entra a "/", redirige a /es o /en según el
// idioma del navegador. Las rutas de sistema y archivos quedan fuera.
export default createMiddleware(routing);

export const config = {
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
