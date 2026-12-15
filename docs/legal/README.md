# Preparación legal de la web

**Estado (15 de diciembre de 2026):** el abogado revisó los textos y los dio por buenos; solo falta completar los datos marcados con `[RELLENAR: …]`, que la web muestra como «pendiente». Las notas `[REVISAR: …]` se quitaron de los textos publicados. Las afirmaciones vienen del libro *The Best Baskets in the World* y se dan por verificadas. Las fotos las tomó la galería y son suyas; en la fachada se difuminaron las caras de los visitantes.

Este documento se preparó sin asesoría jurídica, para la revisión del abogado.

- **Caso:** galería establecida en Panamá que vende a consumidores de la Unión Europea. La venta se cierra por WhatsApp o email; la web no cobra ni recoge datos.
- **Textos legales:** están en `src/content/legal.ts`.
- **Páginas:** `/es/legal/aviso-legal`, `/es/legal/privacidad`, `/es/legal/cookies`, `/es/legal/condiciones` y `/es/legal/devoluciones`, enlazadas en el pie. La versión en inglés (`/en/legal/…`) está en `src/content/legal.en.ts`: es una traducción del texto en español, que es el que revisó el abogado. Los datos comunes (titular, RUC, dirección, correo, fecha) están en `src/content/legal-datos.ts`.
- **Marcas en los textos:**
  - `[RELLENAR: …]` es un dato que falta (en la web aparece como «pendiente»).
  - `[REVISAR: …]` eran las dudas para el abogado; ya revisadas y quitadas del texto.

## Normas y alcance (a confirmar por el abogado)

| Norma | ¿Aplica? (hipótesis) |
|---|---|
| RGPD | Sí, para los datos de personas en la UE a las que se ofrecen y envían piezas (art. 3.2.a). Falta valorar si hace falta un representante en la UE (art. 27). |
| LOPDGDD | Solo en lo que complemente al RGPD para interesados en España, por ejemplo la edad de 14 años. La galería no está establecida en España. |
| LSSI | En principio, no: obliga a prestadores establecidos en España. Aun así, se publican los datos del art. 10 como buena práctica. |
| Consumo (Directiva 2011/83/UE; en España, TRLGDCU) | Sí, en las ventas a distancia a consumidores de la UE, por la protección del Reglamento Roma I, art. 6. |
| Ley 81 de 2019 de Panamá (protección de datos) | Probablemente sí, por ser la ley del país de la galería. Confirmar la referencia exacta. |

## Los 20 puntos

| # | Punto | Estado | Dónde |
|---|---|---|---|
| 1 | Política de privacidad | Hecho, con huecos | `/legal/privacidad` |
| 2 | Términos del servicio | Hecho, con huecos | `/legal/condiciones` |
| 3 | Devoluciones y desistimiento | Hecho, con huecos. Aplica porque se vende a distancia a consumidores de la UE. Incluye el formulario. | `/legal/devoluciones` |
| 4 | Política de cookies | Hecho. Hay una cookie propia (técnica) y las de Google solo al pulsar el mapa. | `/legal/cookies` |
| 5 | Aviso de cookies | Sin banner: no hay nada que lo necesite. El mapa de Google ya no se carga solo, sino al pulsar «Ver mapa», con un aviso al lado. Comprobado: antes del clic no hay ninguna petición a Google. | `src/components/MapaDiferido.tsx` |
| 6 | Casillas de formularios | No aplica: la web no tiene formularios. | — |
| 7 | Campos innecesarios | No aplica: no se piden datos. | — |
| 8 | Servicios de terceros | Tabla abajo. No había librerías sin usar que quitar. | — |
| 9 | Patrones engañosos | Revisado: no hay cuentas atrás, casillas premarcadas ni bajas difíciles. «Abierto ahora» se calcula con la hora real de Panamá y el horario publicado. | `src/components/EstadoHorario.tsx` |
| 10 | Precio final | La web no muestra precios. Las condiciones obligan a dar el total (pieza, envío, impuestos y aduana) por escrito antes del pago. | `/legal/condiciones` |
| 11 | Reseñas | No hay reseñas ni testimonios. La cita del Dr. Whiteford está en un artículo y la fuente está en el texto (ver las afirmaciones). | — |
| 12 | Afirmaciones | Vienen del libro *The Best Baskets in the World*: verificadas. | — |
| 13 | Texto alternativo | Revisado con axe: todas las imágenes que aportan algo tienen texto alternativo en español e inglés; las decorativas lo tienen vacío. | — |
| 14 | Contraste WCAG AA | Revisado con axe (wcag2aa) en 16 páginas, en escritorio y en móvil: 0 fallos. | — |
| 15 | Teclado | Añadido un contorno visible al enfocar con el tabulador en toda la web. Recorrido el Inicio con el tabulador: 47 paradas, todas con contorno. La tira de fotos «Así es la galería por dentro» se puede enfocar y mover con las flechas. | `src/app/globals.css` |
| 16 | Datos de la empresa | Página de aviso legal con huecos. | `/legal/aviso-legal` |
| 17 | Menores | La privacidad dice que la web no está dirigida a menores de 14 años y que no se tratan sus datos. Ver la duda sobre 14 o 16 años. | `/legal/privacidad` |
| 18 | Baja en correos comerciales | No aplica: no se envían correos comerciales. Si algún día se envían, hará falta el consentimiento previo y un enlace de baja en cada correo. | — |
| 19 | Licencias | Lista abajo. Las fotos son de la galería. | — |
| 20 | Ejercer derechos | Por email, explicado en la privacidad (sección «Tus derechos»): ver, corregir o borrar los datos, plazo de un mes y reclamación ante la autoridad. No hay formulario, para no recoger datos nuevos. | `/legal/privacidad` |

## 8. Servicios externos

| Servicio | Para qué | Qué datos recibe | ¿Sale de la UE? |
|---|---|---|---|
| Vercel Inc. | Alojamiento y entrega de la web y de las fotos optimizadas | IP, navegador y páginas pedidas (registros del servidor) | Sí: empresa de EE. UU. con red mundial. REVISAR si está en el Marco de Privacidad de Datos UE-EE. UU. y su DPA. |
| Supabase | Base de datos de la colección y almacén de fotos | Ningún dato del visitante: solo lo consulta el servidor de la web | No recibe datos personales |
| Google Maps | Mapa de Visítanos, **solo al pulsar «Ver mapa»** | IP, navegador y cookies de Google | Sí (EE. UU.) |
| WhatsApp (Meta) | Enlaces wa.me: no carga nada hasta el clic. Si la persona escribe, la conversación pasa por WhatsApp. | Teléfono, nombre y mensajes | Sí |
| DHL | Envíos (fuera de la web) | Nombre, dirección y teléfono | Sí: Panamá, tránsito y destino |
| [RELLENAR] | Cobro (fuera de la web) | Datos de pago | [RELLENAR] |
| Fuentes Fraunces e Inter | Tipografía. Se descargan al compilar y se sirven desde la propia web, sin llamadas a Google. | Ninguno | No |

## 12. Afirmaciones que hay que poder demostrar

Estas frases aparecen en la web; la mayoría vienen de `docs/contenido.md`. Para cada una, ¿hay prueba?

| Frase | Dónde | Duda |
|---|---|---|
| ~~«Te decimos quién la hizo, de qué comunidad viene y con qué la tiñó»~~ | Inicio y Colección (`messages/*.json`, `coleccion.texto`) | **Resuelto:** cambiada por «Pregúntanos por cualquiera y te contamos lo que sabemos de ella». Antes no se cumplía: las 15 piezas no tienen tejedora, pueblo ni tintes cargados. O se completan los datos, o se cambia la frase. |
| «Sin intermediarios: conocemos a cada artesana por su nombre y sabemos de qué río viene cada pieza» | Portada del Inicio (`inicio.texto`) y Nosotros | ¿Se cumple para todas las piezas? |
| «Desde 2001» y «más de dos décadas» | Inicio y Nosotros (`contenido.ts`, alrededor de las líneas 394 y 405) | ¿Hay documentación de la fecha? |
| «1996: un curador de museo las describió entre las más finas que había visto» (Dr. Andrew Hunter Whiteford) | Descubre, «¿Las mejores canastas del mundo?» (línea 356 y siguientes) | ¿Se tiene la referencia exacta de la fuente? |
| «¿Las mejores canastas del mundo?» y «algunas de las mejores canastas del mundo» | Mismo artículo y el libro citado | Se presenta como pregunta y con fundamento. Confirmar la cita del libro *The Best Baskets in the World*. |
| «100 puntadas por pulgada logran las tejedoras más finas» | Cifras del Inicio (`inicio.cifra2`) | No coincide con la Guía del coleccionista («las excepcionales pasan de 80»). Elegir una cifra con fuente. |
| «Más de 30 puntadas por pulgada tiene una buena canasta» | Guía del coleccionista y Colección | Fuente |
| «3 años puede tomar tejer una de las canastas más grandes» y «3 días… una sola vuelta» | Inicio y Cómo se teje | Fuente |
| «0 bocetos: el diseño se planifica de memoria» | Inicio | Fuente o testimonio |
| «1 hectárea de selva da fibra para apenas dos canastas pequeñas al año» | Inicio | Fuente |
| «Más de 4,000 mm de lluvia» y «más de 400 especies de aves» | Descubre, Wounaan y Emberá | Fuente |
| «Con todos los pueblos indígenas de Panamá… artesanos de todas las comunidades del país» | Nosotros (línea 413) | «Todos» y «todas» son absolutos: ¿se puede demostrar? |
| «Se la pasamos al costo a tejedoras de la ciudad» | Nosotros (línea 415) | ¿Hay registro? |
| «Cada canasta es única», «Ninguna se repite» | Pie, Colección y Descubre | Razonable en piezas hechas a mano; confirmar. |
| «Enviamos a todo el mundo con DHL» | Visítanos y pie | ¿Hay países a los que no envían? |

## 19. Licencias

| Recurso | Origen | Licencia | ¿Se puede usar? |
|---|---|---|---|
| Fuentes Fraunces e Inter | Google Fonts, vía `next/font` | SIL Open Font License 1.1 | Sí |
| Iconos (SVG) | Dibujados a mano en el código | Propios | Sí |
| Fotos de estudio de las 15 canastas y sus recortes (`public/recortes/`) | Zip «canastas_para_code» | De la galería | Sí: las tomó la galería |
| Foto «tejido en proceso» (`public/descubre/`) | Mismo zip | De la galería | Sí: la tomó la galería; solo se ve la canasta |
| Fotos del local (`public/galeria/`) | Zip «galeria_webp» | De la galería | Sí: las tomó la galería. Revisadas una a una: solo la fachada mostraba caras (tres visitantes dentro de la puerta), ya difuminadas. |
| Foto del señor Erasmo con una tejedora | Escaneada de un libro | Derechos del libro | **No se usa** (marcada NO-PUBLICAR) |
| Diseños de las canastas | Las tejedoras | — | Se reproducen en fotos de piezas que se venden; confirmar con el abogado |
| Logo o letrero «Galería Arte Indígena» | Foto de la fachada | — | Es su propio letrero |

## Lo que falta (`[RELLENAR]`)

1. Nombre o razón social del titular.
2. RUC u otra identificación fiscal.
3. Dirección completa (en la foto de la fachada se ve el número 844, pero no se ha confirmado).
4. Email de contacto y de privacidad (también sustituye a `[correo]` en Visítanos).
5. Datos de inscripción en el Registro Público, si es una sociedad.
6. Representante en la UE, si el abogado concluye que hace falta.
7. Qué datos se piden en una compra y dónde se guardan.
8. Plazos de conservación: consultas sin compra, compras y registros de Vercel.
9. Banco o servicio de pago, y gestor o contable.
10. ¿WhatsApp normal o WhatsApp Business?
11. Medidas de seguridad para los datos de clientes fuera de la web.
12. Moneda, ITBMS y cómo se calcula el envío.
13. Quién paga el IVA de importación y la aduana en la UE (y si se usa IOSS).
14. Formas de pago.
15. Reserva de piezas antes del pago.
16. Plazo de entrega en la UE y embalaje.
17. Quién paga el envío de una devolución y una estimación de su coste.
18. Si aceptan encargos a medida.
19. Política propia de cambios en la tienda física.
20. Lista exacta de cookies de Google al cargar el mapa (comprobarla con el navegador).
21. Fecha de la última actualización de los textos.
22. Cuenta de Instagram (sigue `[confirmar el usuario exacto]`).

## Dudas jurídicas (`[REVISAR]`), para el abogado

1. Aplicación del RGPD (art. 3.2.a) y necesidad de representante (art. 27).
2. Base legal para conservar facturas si la obligación es solo de la ley panameña: el art. 6.1.c exige ley de la UE o de un Estado miembro.
3. Si hay «transferencia internacional» cuando la persona escribe directamente a la galería en Panamá, y qué garantías aplican (arts. 46 y 49).
4. Si Vercel está en el Marco de Privacidad de Datos UE-EE. UU.
5. Autoridad de control competente.
6. Edad mínima: 14 años (España) o 16 años (para cubrir toda la UE).
7. Exención de la cookie de idioma y validez del clic en «Ver mapa» como consentimiento.
8. Información previa y confirmación «en soporte duradero» por WhatsApp o email (Directiva 2011/83/UE, arts. 6 y 8; TRLGDCU, arts. 97 y 98).
9. Momento en que pasa el riesgo del envío (art. 20 de la Directiva).
10. Plazo de la garantía legal: 2 años como mínimo en la UE, 3 años en España (TRLGDCU, art. 120).
11. Desistimiento: artículos citados, piezas únicas (no están excluidas) y formulario igual al modelo legal.
12. Plataforma ODR: cerrada en 2025 al derogarse el Reglamento 524/2013. Confirmar si hay que mencionar otro sistema.
13. Ley aplicable y tribunales; protección mínima del consumidor de la UE (Roma I, art. 6).
14. Si la LSSI aplica de algún modo a un prestador establecido en Panamá.
15. Referencia exacta de la ley panameña de protección de datos (Ley 81 de 2019).

Lo que no sé con seguridad está marcado como `[REVISAR]` en los propios textos. No hay cifras ni artículos que haya dado por seguros sin marcarlos, salvo el plazo de un mes para responder a los derechos (RGPD, art. 12.3) y los 14 días del desistimiento.
