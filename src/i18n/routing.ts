import { defineRouting } from "next-intl/routing";

// Idiomas de la página. En la fase 3 se agregan fr, de e it aquí.
export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
});
