import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";

// Aviso de Supabase (Database Webhook) cada vez que cambia una canasta o una
// tejedora: la web descarta su copia guardada y la próxima visita ya ve los
// datos nuevos, sin esperar los 15–30 minutos de la caché.
// Solo responde si la petición trae la clave de REVALIDAR_SECRETO (variable de
// entorno en Vercel) en la cabecera "x-revalidar-secreto".
const huella = (texto: string) => createHash("sha256").update(texto).digest();

export async function POST(request: Request) {
  const secreto = process.env.REVALIDAR_SECRETO;
  if (!secreto) return Response.json({ error: "Sin configurar" }, { status: 503 });

  const recibido = request.headers.get("x-revalidar-secreto") ?? "";
  if (!timingSafeEqual(huella(recibido), huella(secreto))) {
    return Response.json({ error: "No autorizado" }, { status: 401 });
  }

  revalidateTag("canastas", { expire: 0 });
  return Response.json({ revalidado: true });
}
