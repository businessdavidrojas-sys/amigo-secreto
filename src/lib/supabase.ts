import { createClient } from "@supabase/supabase-js";

// Clave pública (publishable): solo puede lo que permiten las reglas de acceso.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const clave = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

if (!url || !clave) {
  throw new Error("Faltan NEXT_PUBLIC_SUPABASE_URL o NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY");
}

export const supabase = createClient(url, clave, {
  auth: { persistSession: false, autoRefreshToken: false },
});
