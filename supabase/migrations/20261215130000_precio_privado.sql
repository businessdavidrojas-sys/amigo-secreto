-- El precio no se publica por la API: quien entra con la clave pública
-- (anon) o con una cuenta normal (authenticated) lee todas las columnas
-- de canastas menos precio. El panel de Supabase y la clave secreta no
-- cambian: siguen viéndolo y editándolo.
revoke select on public.canastas from anon, authenticated;

grant select (
  id, slug, nombre, descripcion, tejedora_id, etnia, diseno, puntada,
  alto_cm, diametro_cm, tintes, mostrar_precio, estado, destacada,
  fotos, creada_en
) on public.canastas to anon, authenticated;
