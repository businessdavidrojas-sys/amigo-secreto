# Plan de la página web — Galería de Artes Indígenas

Dec 11, 2026 · @David

## Objetivo y fases

La versión 1 es una vitrina con contenido: dar a conocer la galería, demostrar su autenticidad y el trato directo con las tejedoras Wounaan y Emberá, y enseñar todo lo que hay detrás de una canasta Hosig Di. El contacto es por WhatsApp; todavía no hay venta en línea.

| Fase | Qué incluye | Qué se prepara desde ya |
| --- | --- | --- |
| 1. Vitrina | Inicio, Colección, Descubre, Nosotros, Visítanos. Español e inglés. Botón de WhatsApp en cada canasta. | La base de datos de canastas ya existe; las piezas se cargan desde el panel de Supabase. |
| 2. Panel de admin | Inicio de sesión en `/admin` desde el celular: foto con la cámara, nombre, precio, descripción, marcar como vendida. Traducción automática revisada. | Los campos de la tabla ya coinciden con el formulario. |
| 3. Tienda | Carrito y pago en línea sobre las mismas fichas. Francés, alemán e italiano. | Precio y estado ya están en cada canasta. |

Lo que la página tiene que transmitir, en este orden: somos auténticos y estamos en Panamá, trabajamos día a día con las comunidades, y sabemos de estas canastas más que nadie. El precio no se destaca.

## Mapa del sitio

Menú principal: **Inicio · Colección · Descubre · Nosotros · Visítanos**, más el selector de idioma y un botón fijo de WhatsApp.

| Página | Ruta | Qué lleva |
| --- | --- | --- |
| Inicio | `/es` | Contacto arriba (dirección, horario, WhatsApp), titular y foto principal, datos que impresionan, historia corta del señor Erasmo, mención del libro, avances de Descubre, muestra de la colección, contacto al final. |
| Colección | `/es/coleccion` | Cuadrícula de canastas con filtros: geométrica o figurativa, Wounaan o Emberá, tamaño, disponible o vendida. |
| Ficha de canasta | `/es/coleccion/[slug]` | Fotos, nombre, tejedora, comunidad, medidas, puntada, tintes, botón "Me interesa" que abre WhatsApp con el nombre de la pieza. Enlaces a los temas de Descubre que la explican. |
| Descubre | `/es/descubre` | Índice de los temas. |
| Tema de Descubre | `/es/descubre/[tema]` | Un artículo corto con fotos propias (lista abajo). |
| Nosotros | `/es/nosotros` | Historia de la galería y del señor Erasmo, las comunidades, la forma de trabajar, el libro. |
| Visítanos | `/es/visitanos` | Mapa, horario, WhatsApp, correo, redes, cómo llegar en el Casco Antiguo. |
| Admin (fase 2) | `/admin` | Privada, con inicio de sesión. |

Temas de Descubre, todos redactados con palabras propias a partir del libro y de la experiencia de la galería:

1. El Darién: de dónde nace cada canasta
2. Wounaan y Emberá: dos pueblos, dos lenguas
3. De palma a canasta: chunga, nahuala y tintes
4. Cómo se teje una Hosig Di
5. Cómo nació un arte nuevo
6. Las mujeres detrás de cada pieza
7. Guía del coleccionista
8. Cómo cuidar tu canasta
9. ¿Las mejores canastas del mundo?

## Base de datos

Tres tablas en Supabase (PostgreSQL). Las fotos van en Supabase Storage, en un bucket `canastas`.

**`canastas`**: una fila por pieza.

| Campo | Tipo | Ejemplo / nota |
| --- | --- | --- |
| `id` | uuid | automático |
| `slug` | text, único | `guacamaya-rio-tuira-01`, para la URL |
| `nombre` | jsonb | `{"es": "Guacamayas en el árbol", "en": "Macaws in the tree"}` |
| `descripcion` | jsonb | mismo formato por idioma |
| `tejedora_id` | uuid → `tejedoras` | puede quedar vacío si no se sabe |
| `etnia` | text | `wounaan` o `embera` |
| `diseno` | text | `geometrico`, `figurativo` o `mixto` |
| `puntada` | text | `peine` o `escalera` |
| `alto_cm`, `diametro_cm` | numeric |  |
| `tintes` | text\[\] | `{jagua, achiote}` |
| `precio` | numeric | puede quedar vacío para mostrar "consultar" |
| `mostrar_precio` | boolean |  |
| `estado` | text | `disponible`, `reservada` o `vendida` |
| `destacada` | boolean | aparece en el Inicio |
| `fotos` | text\[\] | rutas en Storage; la primera es la principal |
| `creada_en` | timestamptz | automático |

**`tejedoras`**: `id`, `nombre`, `comunidad`, `etnia`, `bio` (jsonb por idioma), `foto`, `consentimiento` (boolean: solo se muestra en la página si ella aceptó).

**`traducciones_pendientes`** (fase 2): textos traducidos automáticamente que esperan revisión antes de publicarse.

Reglas de acceso: cualquiera puede leer las canastas y las tejedoras con consentimiento; solo el usuario administrador puede crear, editar o borrar.

## Tecnología y arquitectura

| Pieza | Herramienta | Para qué |
| --- | --- | --- |
| Página | Next.js (App Router) + TypeScript | Lo que ve el visitante; rápido en celular y bueno para Google. |
| Estilos | Tailwind CSS | Para llevar el diseño C a código con colores y tipografías definidos una sola vez. |
| Datos y fotos | Supabase (Postgres + Storage + Auth) | Canastas, tejedoras, fotos e inicio de sesión del admin en un solo lugar. Plan gratuito al inicio. |
| Idiomas | `next-intl` | Rutas `/es`, `/en` y textos por idioma. |
| Hosting | Vercel | Publica cada cambio de GitHub automáticamente. Plan gratuito al inicio. |
| Código | GitHub | Repositorio del proyecto, conectado a Vercel y a Claude Code. |
| Dominio | Por definir | Por ejemplo, `galeriadeartesindigenas.com`; hay que ver cuál está libre. |

Cómo fluye: el visitante abre la página en Vercel → Next.js pide las canastas a Supabase → muestra la colección. En la fase 2, el admin entra a `/admin`, sube la foto a Storage y guarda la fila en `canastas`; la página la muestra sin desplegar nada nuevo.

Odoo: la galería ya usa Odoo. Más adelante se puede evaluar sincronizar el inventario, pero no entra en la versión 1.

## Idiomas

Se lanza en español e inglés; francés, alemán e italiano llegan cuando el contenido esté estable. Son los mercados europeos que más visitan Panamá después de España, que ya está cubierta con el español. Holandeses y británicos quedan cubiertos con el inglés.

- Cada idioma con su ruta (`/es`, `/en`, luego `/fr`, `/de`, `/it`) y etiquetas `hreflang` para Google.
- La primera visita detecta el idioma del navegador; después manda lo que elija la persona.
- Textos fijos y artículos de Descubre: archivos de traducción por idioma, revisados por una persona.
- Canastas: se escriben en español y se traducen automáticamente en el panel, con revisión antes de publicar.

Fuente de las cifras de visitantes: [La Prensa](https://www.prensa.com/economia/mas-de-300-mil-visitantes-de-europa-recibio-panama-en-2025/), datos de 2025.

## Diseño

El diseño visual se define en la fase de programación y es prioridad. Las propuestas hechas hasta ahora se descartaron por verse anticuadas. Lo que sí se mantiene es la paleta de colores de tierra:

| Uso | Color |
| --- | --- |
| Fondo | Arena `#D9C9A8`, tarjetas `#E8DCC4` |
| Texto y bloques oscuros | Café jagua `#2B1A10` |
| Acento | Rojo tierra `#7A2E12` |
| Detalles y cifras | Ocre `#E9B25C` |

Reglas que no cambian: fotos reales propias (nada de bancos de imágenes), contacto visible desde arriba, nada de degradados ni emojis, y que funcione primero en celular.

Para Claude Code: antes de programar cada página, proponer el diseño con referencias actuales y esperar aprobación. Debe verse fresco y moderno, nada exagerado y distinto a las plantillas típicas.

## Pendientes

- [x] Dirección, horario y WhatsApp (+507 6659-0759), tomados de Google Maps
- [ ] Correo de la galería y usuario exacto de Instagram
- [ ] Nombre oficial para la página (en Google Maps figura como "La Galería Indígena")
- [x] Trayectoria: desde 2001
- [x] Precio: no se muestra en la versión 1
- [x] Envíos internacionales con DHL
- [x] Logo: no hay; se usa el nombre en tipografía
- [ ] Fotos de 10 a 20 canastas sobre fondo neutro, con buena luz
- [ ] Fotos de la tienda, del señor Erasmo y de viajes al Darién
- [ ] Tejedoras: sección "Próximamente" hasta tener nombres y permisos
- [ ] Datos de cada canasta para la primera carga: medidas, puntada, tintes
- [ ] Dominio: elegir y comprar
- [x] Cuenta de GitHub
- [ ] Cuentas de Supabase y Vercel

## Arranque en Claude Code

Orden de trabajo:

1. Crear el proyecto de Next.js con TypeScript, Tailwind y `next-intl`, y subirlo a GitHub.
2. Crear el proyecto de Supabase, las tablas y reglas de acceso de la sección Base de datos y el bucket `canastas`.
3. Proponer el diseño con referencias actuales y la paleta de colores y, cuando esté aprobado, crear los componentes: encabezado, barra de contacto, tarjeta de canasta y pie de página.
4. Construir el Inicio y la Colección leyendo de Supabase, con 3 o 4 canastas de prueba.
5. Construir la ficha de canasta con el botón de WhatsApp.
6. Agregar Descubre, Nosotros y Visítanos con los textos aprobados.
7. Publicar en Vercel y conectar el dominio.

Mensaje para arrancar (copiar tal cual en Claude Code, junto con este documento):

> Vamos a construir la página web de la Galería de Artes Indígenas según docs/plan.md. Todos los textos de la página están en docs/contenido.md: úsalos tal cual y no inventes datos; lo que está entre corchetes se queda como está. Empieza por el paso 1 y el paso 2 del arranque: crea el proyecto de Next.js con TypeScript, Tailwind y next-intl (español e inglés), y escribe el SQL de las tablas `canastas` y `tejedoras` con sus reglas de acceso para Supabase. Explícame cada paso, porque quiero entender lo que se hace.
