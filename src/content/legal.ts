// Textos legales de la galería, PENDIENTES DE REVISIÓN POR UN ABOGADO.
// Caso: galería establecida en Panamá que vende a consumidores de la UE por
// WhatsApp o email (la web no es una tienda: no cobra ni recoge datos).
//
// Marcas:
//   [RELLENAR: …]  dato de la galería que falta.
//   [REVISAR: …]   duda jurídica (artículo, plazo o si aplica) para el abogado.
// Las páginas pintan ambas marcas resaltadas para que no pasen desapercibidas.

export type SeccionLegal = {
  titulo: string;
  parrafos?: string[];
  lista?: string[];
  tabla?: { cabecera: string[]; filas: string[][] };
  despues?: string[];
};

export type PaginaLegal = {
  slug: string;
  titulo: string;
  bajada: string;
  secciones: SeccionLegal[];
};

// Datos de la galería: los mismos en todas las páginas.
const TITULAR = "[RELLENAR: nombre o razón social del titular]";
const RUC = "[RELLENAR: RUC u otra identificación fiscal]";
const DOMICILIO = "[RELLENAR: dirección completa en el Casco Antiguo, Ciudad de Panamá]";
const EMAIL = "[RELLENAR: email de contacto, también para privacidad]";
const WHATSAPP = "+507 6659-0759";
const ACTUALIZADO = "[RELLENAR: fecha de la última actualización]";

export const ACTUALIZACION = ACTUALIZADO;

export const PAGINAS_LEGALES: PaginaLegal[] = [
  {
    slug: "aviso-legal",
    titulo: "Aviso legal",
    bajada: "Quién está detrás de esta web y cómo contactarnos.",
    secciones: [
      {
        titulo: "Titular de la web",
        lista: [
          `Titular: ${TITULAR}`,
          `Identificación fiscal: ${RUC}`,
          `Domicilio: ${DOMICILIO}`,
          `Email: ${EMAIL}`,
          `WhatsApp: ${WHATSAPP}`,
          "Datos registrales: [RELLENAR: inscripción en el Registro Público de Panamá, si es una sociedad]",
        ],
        despues: [
          "[REVISAR: la LSSI (art. 10) obliga a los prestadores establecidos en España. La galería está en Panamá, así que estos datos se publican como buena práctica y por la información previa que exige la normativa de consumo de la UE para la venta a distancia.]",
        ],
      },
      {
        titulo: "Para qué sirve esta web",
        parrafos: [
          "Esta web presenta la galería, su colección de canastas Wounaan y Emberá y artículos sobre cómo se hacen. No es una tienda online: no se puede pagar ni crear una cuenta. Si quieres comprar una pieza, nos escribes por WhatsApp o email y acordamos la venta por ese medio, según las condiciones de venta publicadas en esta web.",
        ],
      },
      {
        titulo: "Fotos, textos y diseño",
        parrafos: [
          `Los textos y las fotos de esta web son de ${TITULAR} o se usan con permiso de sus autores. [RELLENAR: confirmar quién tomó cada grupo de fotos y que hay permiso para usarlas; ver docs/legal/licencias.md.] No se pueden copiar ni usar con fines comerciales sin nuestro permiso. Puedes compartir los enlaces a cualquier página.`,
          "Los diseños de las canastas son obra de las tejedoras que las hicieron.",
          "Tipografías: Fraunces e Inter, con licencia SIL Open Font License 1.1. Los iconos están dibujados para esta web.",
        ],
      },
      {
        titulo: "Exactitud de la información",
        parrafos: [
          "Cada canasta está hecha a mano y es única. Las fotos pueden variar ligeramente en color según la pantalla. Antes de cerrar una compra te confirmamos por escrito la pieza, sus medidas y el precio final.",
        ],
      },
      {
        titulo: "Ley aplicable",
        parrafos: [
          "[REVISAR: ley aplicable y tribunales competentes para la web y las ventas. Si se elige la ley de Panamá, a los consumidores residentes en la UE se les siguen aplicando las normas de protección de su país que no se pueden excluir por contrato (Reglamento Roma I, art. 6).]",
        ],
      },
    ],
  },

  {
    slug: "privacidad",
    titulo: "Política de privacidad",
    bajada: "Qué datos tratamos, para qué y cómo ejercer tus derechos.",
    secciones: [
      {
        titulo: "Quién trata tus datos",
        lista: [
          `Responsable: ${TITULAR}`,
          `Identificación fiscal: ${RUC}`,
          `Domicilio: ${DOMICILIO}`,
          `Email para cualquier asunto de privacidad: ${EMAIL}`,
        ],
        despues: [
          "Somos una galería establecida en Panamá. Como ofrecemos y enviamos piezas a personas que viven en la Unión Europea, aplicamos a sus datos el Reglamento General de Protección de Datos (RGPD), además de la Ley 81 de 2019 de Panamá. [REVISAR: aplicación del RGPD por el art. 3.2.a y referencia exacta de la ley panameña.]",
          "Representante en la UE: [RELLENAR / REVISAR: el art. 27 del RGPD exige nombrar un representante en la UE salvo que el tratamiento sea ocasional, no incluya a gran escala datos especialmente protegidos y no suponga riesgo. Valorar si hace falta y, en su caso, poner aquí su nombre y contacto.]",
        ],
      },
      {
        titulo: "Qué datos tratamos",
        parrafos: [
          "Esta web no tiene formularios, registro ni herramientas de analítica: navegar por ella no nos da tu nombre ni tu email. Los únicos datos que recibimos al navegar son técnicos:",
        ],
        lista: [
          "Registros del servidor: tu dirección IP, el navegador y las páginas pedidas. Los guarda nuestro proveedor de alojamiento (Vercel) para que la web funcione y sea segura.",
          "Una cookie de idioma, solo si eliges un idioma distinto al de tu navegador. Detalle en la política de cookies.",
          "Si pulsas «Ver mapa» en la página Visítanos, Google recibe tu IP y puede instalar sus cookies. Hasta que lo pulsas, no se carga nada de Google.",
        ],
        despues: [
          "Si nos escribes por WhatsApp o email, tratamos los datos que nos des: tu nombre, tu teléfono o email y lo que escribas. Si compras, además la dirección de envío y los datos necesarios para el pago y la factura. [RELLENAR: confirmar qué datos se piden en una compra y dónde se guardan: WhatsApp, hoja de cálculo, programa de facturación…]",
        ],
      },
      {
        titulo: "Para qué los usamos y con qué base legal",
        tabla: {
          cabecera: ["Finalidad", "Base legal (RGPD)"],
          filas: [
            ["Responder tus consultas sobre una pieza o una visita", "Aplicar medidas precontractuales a petición tuya (art. 6.1.b)"],
            ["Gestionar tu compra, el pago y el envío", "Ejecución del contrato de compraventa (art. 6.1.b)"],
            ["Guardar facturas y registros contables", "[REVISAR: si la obligación viene solo de la ley de Panamá, el art. 6.1.c no aplica (exige ley de la UE o de un Estado miembro); valorar interés legítimo, art. 6.1.f]"],
            ["Mantener la web funcionando y segura (registros del servidor)", "Interés legítimo (art. 6.1.f)"],
            ["Mostrarte el mapa de Google cuando lo pides", "Tu consentimiento, al pulsar «Ver mapa» (art. 6.1.a)"],
          ],
        },
        despues: [
          "No te enviamos publicidad ni boletines. No tomamos decisiones automatizadas ni hacemos perfiles sobre ti.",
        ],
      },
      {
        titulo: "Cuánto tiempo los guardamos",
        lista: [
          "Consultas que no terminan en compra: [RELLENAR: plazo, por ejemplo hasta X meses después de la última conversación].",
          "Datos de una compra: mientras dure la relación y, después, el tiempo que exija la ley para facturas y reclamaciones. [RELLENAR: plazo según la normativa fiscal de Panamá] [REVISAR: plazo de reclamación de un consumidor de la UE].",
          "Registros del servidor: el tiempo que los conserve el proveedor de alojamiento. [RELLENAR: comprobar el plazo en el plan de Vercel contratado.]",
        ],
      },
      {
        titulo: "Con quién los compartimos",
        tabla: {
          cabecera: ["Quién", "Para qué", "Dónde"],
          filas: [
            ["Vercel Inc.", "Alojamiento de la web y registros del servidor", "Estados Unidos y otros países [REVISAR: si está adherida al Marco de Privacidad de Datos UE-EE. UU.]"],
            ["WhatsApp (Meta)", "Si nos escribes por WhatsApp, la conversación pasa por su servicio", "Varios países, según la política de WhatsApp [RELLENAR: ¿WhatsApp normal o WhatsApp Business?]"],
            ["DHL", "Entregar tu pedido: nombre, dirección y teléfono", "Panamá, tránsito y país de destino"],
            ["[RELLENAR: banco o servicio de pago]", "Cobrar la compra", "[RELLENAR]"],
            ["[RELLENAR: gestor o contable, si lo hay]", "Llevar la contabilidad", "Panamá"],
            ["Google", "Solo si pulsas «Ver mapa»: mostrar el mapa", "Estados Unidos y otros países"],
          ],
        },
        despues: [
          "No vendemos tus datos ni los cedemos para publicidad.",
          "Transferencias fuera de la UE: tus datos llegan a Panamá, que no tiene una decisión de adecuación de la Comisión Europea, y a los proveedores de la tabla. [REVISAR: si cuando nos escribes directamente hay una «transferencia» en el sentido del RGPD y qué garantías corresponden (cláusulas contractuales tipo con los proveedores, art. 46, o excepciones del art. 49).]",
        ],
      },
      {
        titulo: "Tus derechos",
        parrafos: [
          "Puedes pedirnos en cualquier momento:",
        ],
        lista: [
          "Ver qué datos tuyos tenemos (acceso).",
          "Corregirlos si están mal (rectificación).",
          "Que los borremos (supresión).",
          "Que dejemos de usarlos o los usemos solo para algo concreto (oposición y limitación).",
          "Recibirlos en un formato que puedas llevar a otro sitio (portabilidad).",
          "Retirar tu consentimiento, por ejemplo para el mapa, sin que eso afecte a lo hecho antes.",
        ],
        despues: [
          `Cómo pedirlo: escríbenos a ${EMAIL} indicando qué derecho quieres ejercer y un dato para encontrarte (por ejemplo, el teléfono desde el que nos escribiste). Solo te pediremos algo más para comprobar que eres tú si tenemos dudas razonables. Te respondemos en un plazo máximo de un mes, que podemos ampliar dos meses más si la petición es compleja; en ese caso te avisamos dentro del primer mes. Es gratis.`,
          "Si crees que no hemos atendido bien tu petición, puedes reclamar ante la autoridad de protección de datos de tu país. En España es la Agencia Española de Protección de Datos (www.aepd.es). [REVISAR: autoridad competente para un responsable sin establecimiento en la UE.]",
        ],
      },
      {
        titulo: "Menores",
        parrafos: [
          "Esta web y nuestras ventas no están dirigidas a menores de 14 años, y no tratamos a sabiendas sus datos. Si eres madre, padre o tutor y crees que tu hijo o hija nos ha escrito, avísanos y borraremos sus datos. [REVISAR: 14 años es la edad de la LOPDGDD (España); en otros países de la UE va de 13 a 16. Valorar si fijar 16 para cubrir toda la UE.]",
        ],
      },
      {
        titulo: "Seguridad",
        parrafos: [
          "La web se sirve siempre con conexión cifrada (HTTPS) y la base de datos de la colección no guarda datos de personas. [RELLENAR: medidas para los datos de clientes que se guardan fuera de la web, por ejemplo, quién tiene acceso al teléfono y a las hojas de cálculo.]",
        ],
      },
      {
        titulo: "Cambios en esta política",
        parrafos: [
          `Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha. Última actualización: ${ACTUALIZADO}.`,
        ],
      },
    ],
  },

  {
    slug: "cookies",
    titulo: "Política de cookies",
    bajada: "Esta web casi no usa cookies. Aquí está la lista completa.",
    secciones: [
      {
        titulo: "Qué es una cookie",
        parrafos: [
          "Una cookie es un pequeño archivo que una web guarda en tu navegador para recordar algo, por ejemplo el idioma que elegiste.",
        ],
      },
      {
        titulo: "Cookies que usa esta web",
        tabla: {
          cabecera: ["Nombre", "De quién", "Para qué", "Cuánto dura"],
          filas: [
            ["NEXT_LOCALE", "Propia", "Recordar el idioma que elegiste cuando no es el de tu navegador. Es técnica: sin ella, la web te mostraría el otro idioma.", "Hasta que cierras el navegador [REVISAR: confirmado en la configuración de la web; comprobarlo también en el navegador]"],
            ["Cookies de Google (por ejemplo NID)", "Google", "Solo si pulsas «Ver mapa» en Visítanos: mostrar el mapa y lo que Google indique en su política", "Las fija Google [RELLENAR: lista exacta y duración, comprobada con el navegador al cargar el mapa]"],
          ],
        },
        despues: [
          "No usamos cookies de analítica, publicidad ni redes sociales. Los botones de WhatsApp son enlaces normales: no cargan nada de WhatsApp hasta que los pulsas.",
        ],
      },
      {
        titulo: "Por qué no te mostramos un aviso de cookies",
        parrafos: [
          "La cookie de idioma es técnica y sirve para algo que tú pides, así que no necesita tu consentimiento. El mapa de Google sí lo necesitaría, por eso no se carga solo: aparece únicamente cuando pulsas «Ver mapa», y lo tienes que pulsar en cada visita. [REVISAR: que la cookie de idioma esté exenta (Directiva 2002/58/CE, art. 5.3, y guía de cookies de la AEPD sobre personalización elegida por el usuario) y que el clic en «Ver mapa», con el aviso que lo acompaña, sea un consentimiento válido.]",
        ],
      },
      {
        titulo: "Cómo borrarlas o bloquearlas",
        parrafos: [
          "Puedes borrar o bloquear las cookies desde la configuración de tu navegador. Si bloqueas la de idioma, la web seguirá funcionando, pero puede que te muestre el idioma de tu navegador.",
          "Política de cookies de Google: policies.google.com/technologies/cookies",
        ],
      },
    ],
  },

  {
    slug: "condiciones",
    titulo: "Condiciones de venta y uso",
    bajada: "Cómo comprar una pieza, cuánto cuesta en total y cómo llega.",
    secciones: [
      {
        titulo: "Qué ofrecemos",
        parrafos: [
          `${TITULAR} vende canastas tejidas a mano por artesanas Wounaan y Emberá del Darién, en la tienda del Casco Antiguo y a distancia. Esta web es informativa: muestra la colección, pero la compra a distancia se acuerda por WhatsApp (${WHATSAPP}) o email (${EMAIL}).`,
          "Usar la web es gratis y no necesita cuenta, así que no hay nada de lo que darse de baja. Si nos escribiste y no quieres que guardemos la conversación, pídenos que la borremos (ver la política de privacidad).",
        ],
      },
      {
        titulo: "Cómo se compra a distancia",
        lista: [
          "Nos escribes con la pieza que te interesa.",
          "Te confirmamos que está disponible y te mandamos por escrito: la pieza, sus medidas, el precio, el envío, el precio total, la forma de pago, el plazo de entrega y tu derecho a devolverla.",
          "Si estás de acuerdo, pagas y te enviamos la confirmación del pedido por escrito (WhatsApp o email).",
          "Reservamos la pieza para ti desde que recibimos el pago. [RELLENAR: ¿reservan antes del pago? ¿por cuánto tiempo?]",
        ],
        despues: [
          "[REVISAR: que la información previa por WhatsApp o email y la confirmación en «soporte duradero» cumplan los arts. 6 y 8 de la Directiva 2011/83/UE (arts. 97 y 98 del TRLGDCU).]",
        ],
      },
      {
        titulo: "Precio total, sin sorpresas",
        parrafos: [
          "Antes de que pagues, te damos el precio final con todo lo que te vamos a cobrar:",
        ],
        lista: [
          "Precio de la pieza. [RELLENAR: moneda (USD) y si incluye ITBMS.]",
          "Envío con DHL a tu dirección. [RELLENAR: cómo se calcula y si se cobra aparte.]",
          "Impuestos y aduana al llegar a la UE: [RELLENAR: si los paga la galería (envío con impuestos pagados) o los pagas tú a DHL al recibir el paquete. Si los pagas tú, te diremos antes de la compra que existen y una estimación.]",
        ],
        despues: [
          "No hay cargos que no te hayamos dicho antes del pago.",
          "[REVISAR: si se usa el régimen de ventanilla única de importación (IOSS) de la UE para envíos de hasta 150 € y quién figura como importador.]",
        ],
      },
      {
        titulo: "Cómo se paga",
        parrafos: ["[RELLENAR: formas de pago aceptadas (transferencia, enlace de pago, tarjeta en tienda…) y el proveedor que las procesa.]"],
      },
      {
        titulo: "Envío y entrega",
        parrafos: [
          "Enviamos con DHL a todo el mundo. [RELLENAR: plazo habitual de entrega en la UE y cómo se embala la pieza.] Te mandamos el número de seguimiento al enviarla.",
          "Mientras la pieza viaja, el riesgo es nuestro: si se pierde o llega dañada, te devolvemos el dinero o buscamos contigo una solución. Pasa a ser tuyo cuando tú (o quien indiques) la recibes. [REVISAR: art. 20 de la Directiva 2011/83/UE.]",
        ],
      },
      {
        titulo: "Garantía",
        parrafos: [
          "Cada canasta está hecha a mano: pequeñas irregularidades del tejido y diferencias de color con la foto son propias de la pieza, no defectos. Si la pieza llega con un defecto o no es la que acordamos, tienes la garantía legal que te reconoce la ley de tu país. [REVISAR: plazo de la garantía legal de conformidad; en la UE el mínimo es de 2 años y en España es de 3 años (art. 120 TRLGDCU).]",
        ],
      },
      {
        titulo: "Devoluciones",
        parrafos: ["Tienes 14 días para devolver una compra a distancia. Todo el detalle, con el formulario, está en la política de devoluciones."],
      },
      {
        titulo: "Reclamaciones",
        parrafos: [
          `Si algo no ha ido bien, escríbenos a ${EMAIL}. [REVISAR: la plataforma europea de resolución de litigios en línea (ODR) dejó de funcionar en 2025 al derogarse el Reglamento 524/2013; confirmar si hay que mencionar algún sistema de resolución alternativa.]`,
        ],
      },
      {
        titulo: "Ley aplicable",
        parrafos: [
          "[REVISAR: ley y tribunales. Aunque se elija la ley de Panamá, al consumidor que vive en la UE le protegen las normas de su país que no se pueden excluir (Reglamento Roma I, art. 6).]",
        ],
      },
    ],
  },

  {
    slug: "devoluciones",
    titulo: "Devoluciones y desistimiento",
    bajada: "Si compras a distancia, tienes 14 días para cambiar de opinión.",
    secciones: [
      {
        titulo: "Tu derecho a desistir",
        parrafos: [
          "Si compraste a distancia (por WhatsApp o email) y eres consumidor, puedes desistir de la compra sin dar ningún motivo en un plazo de 14 días naturales desde el día en que tú, o la persona que indiques (que no sea el transportista), recibes la pieza.",
          `Para hacerlo, avísanos antes de que acabe el plazo con un mensaje claro por email (${EMAIL}) o WhatsApp (${WHATSAPP}). Puedes usar el formulario de abajo, pero no es obligatorio. Basta con que el aviso salga antes de que terminen los 14 días.`,
          "[REVISAR: arts. 9 a 16 de la Directiva 2011/83/UE; en España, arts. 102 a 108 del TRLGDCU.]",
        ],
      },
      {
        titulo: "Qué pasa después",
        lista: [
          "Te devolvemos todo lo que pagaste, incluido el envío normal hasta tu casa, en un máximo de 14 días desde que nos avisas. Usamos el mismo medio de pago que usaste, salvo que acordemos otro sin coste para ti.",
          "Podemos esperar a recibir la pieza, o a que nos muestres que ya la enviaste, antes de devolverte el dinero.",
          "Tienes que enviarnos la pieza en un máximo de 14 días desde que nos avisas, a: " + DOMICILIO + ".",
          "El envío de vuelta lo pagas tú. [RELLENAR: confirmar; si lo paga la galería, cambiar esta línea. Por el tamaño y la fragilidad de algunas piezas, indicar una estimación de su coste.]",
          "Solo respondes si la pieza pierde valor por usarla más de lo necesario para verla y comprobarla. Embálala bien: es frágil.",
        ],
      },
      {
        titulo: "Cuándo no hay derecho a desistir",
        lista: [
          "Encargos hechos a tu medida o con un diseño que tú pediste. [RELLENAR: confirmar si la galería acepta encargos.]",
          "Compras hechas en persona en la tienda: la ley no da un derecho de desistimiento. [RELLENAR: política propia de la tienda para cambios o devoluciones, si la hay.]",
        ],
        despues: [
          "Que una canasta sea única o hecha a mano no la excluye: si la compraste a distancia, puedes devolverla. [REVISAR]",
        ],
      },
      {
        titulo: "Formulario de desistimiento",
        parrafos: [
          "Copia este texto, complétalo y envíanoslo por email o WhatsApp:",
        ],
        lista: [
          `Para: ${TITULAR}, ${DOMICILIO}, ${EMAIL}`,
          "Por la presente te comunico que desisto de mi contrato de compra de la siguiente pieza: ____",
          "Pedida el: ____ / Recibida el: ____",
          "Nombre: ____",
          "Dirección: ____",
          "Firma (solo si lo envías en papel): ____",
          "Fecha: ____",
        ],
        despues: [
          "[REVISAR: que el contenido coincide con el modelo del anexo I.B de la Directiva 2011/83/UE (anexo B del TRLGDCU).]",
        ],
      },
    ],
  },
];

export function paginaLegal(slug: string): PaginaLegal | undefined {
  return PAGINAS_LEGALES.find((p) => p.slug === slug);
}
