-- Galería de Artes Indígenas
-- Tablas canastas y tejedoras, con reglas de acceso (Row Level Security).
--
-- Reglas:
--   * Cualquiera (visitante sin sesión) puede leer las canastas.
--   * Cualquiera puede leer las tejedoras que dieron consentimiento.
--   * Solo un administrador (fila en la tabla administradores) puede
--     crear, editar o borrar canastas y tejedoras.

-- ---------------------------------------------------------------------------
-- 1. Administradores
-- ---------------------------------------------------------------------------

-- Lista de usuarios de Supabase Auth que son administradores.
-- Se llena a mano desde el panel de Supabase, con el id del usuario.
create table public.administradores (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.administradores enable row level security;

-- Cada administrador solo puede ver su propia fila. Nadie escribe aquí desde la web.
create policy "administradores: ver la propia fila"
  on public.administradores
  for select
  to authenticated
  using (user_id = (select auth.uid()));

-- Devuelve true si la sesión actual es de un administrador.
-- security definer: la función lee la lista aunque el visitante no tenga permiso
-- directo sobre ella. Solo devuelve true/false, nunca datos de la lista.
create or replace function public.es_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.administradores
    where user_id = (select auth.uid())
  );
$$;

-- ---------------------------------------------------------------------------
-- 2. Tejedoras
-- ---------------------------------------------------------------------------

create table public.tejedoras (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  comunidad text,
  etnia text check (etnia in ('wounaan', 'embera')),
  bio jsonb not null default '{}'::jsonb,           -- {"es": "...", "en": "..."}
  foto text,                                        -- ruta en Storage, bucket canastas
  consentimiento boolean not null default false     -- solo se muestra si ella aceptó
);

-- ---------------------------------------------------------------------------
-- 3. Canastas
-- ---------------------------------------------------------------------------

create table public.canastas (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,                        -- para la URL, ej. guacamaya-rio-tuira-01
  nombre jsonb not null check (nombre ? 'es'),      -- {"es": "...", "en": "..."}; el español es obligatorio
  descripcion jsonb not null default '{}'::jsonb,
  tejedora_id uuid references public.tejedoras (id) on delete set null,
  etnia text not null check (etnia in ('wounaan', 'embera')),
  diseno text check (diseno in ('geometrico', 'figurativo', 'mixto')),
  puntada text check (puntada in ('peine', 'escalera')),
  alto_cm numeric,
  diametro_cm numeric,
  tintes text[] not null default '{}',              -- ej. {jagua, achiote}
  precio numeric check (precio >= 0),               -- puede quedar vacío
  mostrar_precio boolean not null default false,
  estado text not null default 'disponible'
    check (estado in ('disponible', 'reservada', 'vendida')),
  destacada boolean not null default false,         -- aparece en el Inicio
  fotos text[] not null default '{}',               -- rutas en Storage; la primera es la principal
  creada_en timestamptz not null default now()
);

create index canastas_tejedora_id_idx on public.canastas (tejedora_id);

-- ---------------------------------------------------------------------------
-- 4. Reglas de acceso
-- ---------------------------------------------------------------------------

alter table public.tejedoras enable row level security;
alter table public.canastas enable row level security;

-- Permisos base de las tablas: el visitante anónimo solo lee.
revoke all on public.administradores, public.tejedoras, public.canastas from anon;
grant select on public.tejedoras, public.canastas to anon;

grant select on public.administradores to authenticated;
grant select, insert, update, delete on public.tejedoras, public.canastas to authenticated;

-- Tejedoras: se ven las que dieron consentimiento; el administrador ve todas.
create policy "tejedoras: leer con consentimiento o ser admin"
  on public.tejedoras
  for select
  to anon, authenticated
  using (consentimiento or public.es_admin());

create policy "tejedoras: admin crea"
  on public.tejedoras
  for insert
  to authenticated
  with check (public.es_admin());

create policy "tejedoras: admin edita"
  on public.tejedoras
  for update
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

create policy "tejedoras: admin borra"
  on public.tejedoras
  for delete
  to authenticated
  using (public.es_admin());

-- Canastas: todas se pueden leer; solo el administrador escribe.
create policy "canastas: leer todas"
  on public.canastas
  for select
  to anon, authenticated
  using (true);

create policy "canastas: admin crea"
  on public.canastas
  for insert
  to authenticated
  with check (public.es_admin());

create policy "canastas: admin edita"
  on public.canastas
  for update
  to authenticated
  using (public.es_admin())
  with check (public.es_admin());

create policy "canastas: admin borra"
  on public.canastas
  for delete
  to authenticated
  using (public.es_admin());

-- ---------------------------------------------------------------------------
-- 5. Bucket de fotos "canastas" (Supabase Storage)
-- ---------------------------------------------------------------------------

-- Bucket público: las fotos se ven con su URL.
insert into storage.buckets (id, name, public)
values ('canastas', 'canastas', true)
on conflict (id) do nothing;

-- Cualquiera puede ver las fotos del bucket.
create policy "fotos: leer"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'canastas');

-- Solo el administrador sube, reemplaza y borra fotos.
create policy "fotos: admin sube"
  on storage.objects
  for insert
  to authenticated
  with check (bucket_id = 'canastas' and public.es_admin());

create policy "fotos: admin reemplaza"
  on storage.objects
  for update
  to authenticated
  using (bucket_id = 'canastas' and public.es_admin())
  with check (bucket_id = 'canastas' and public.es_admin());

create policy "fotos: admin borra"
  on storage.objects
  for delete
  to authenticated
  using (bucket_id = 'canastas' and public.es_admin());
