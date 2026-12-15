// English version of the legal pages: a translation of legal.ts, which is the
// text the lawyer reviewed. Same slugs and structure. [RELLENAR: …] marks
// missing details and is shown as "pending".
import type { PaginaLegal } from "./legal";
import { ACTUALIZADO_EN, DOMICILIO, EMAIL, RUC, TITULAR, WHATSAPP } from "./legal-datos";

export const PAGINAS_LEGALES_EN: PaginaLegal[] = [
  {
    slug: "aviso-legal",
    titulo: "Legal notice",
    bajada: "Who is behind this website and how to contact us.",
    secciones: [
      {
        titulo: "Website owner",
        lista: [
          `Owner: ${TITULAR}`,
          `Tax ID: ${RUC}`,
          `Address: ${DOMICILIO}`,
          `Email: ${EMAIL}`,
          `WhatsApp: ${WHATSAPP}`,
          "Registration details: [RELLENAR: inscripción en el Registro Público de Panamá, si es una sociedad]",
        ],
      },
      {
        titulo: "What this website is for",
        parrafos: [
          "This website presents the gallery, its collection of Wounaan and Emberá baskets and articles about how they are made. It is not an online shop: you cannot pay or create an account. If you want to buy a piece, you write to us by WhatsApp or email and we agree on the sale that way, under the terms of sale published on this website.",
        ],
      },
      {
        titulo: "Photos, texts and design",
        parrafos: [
          "The texts and photos on this website belong to the gallery: we took the photos ourselves. They may not be copied or used for commercial purposes without our permission. You are welcome to share links to any page.",
          "The basket designs are the work of the weavers who made them.",
          "Typefaces: Fraunces and Inter, under the SIL Open Font License 1.1. The icons were drawn for this website.",
        ],
      },
      {
        titulo: "Accuracy of the information",
        parrafos: [
          "Every basket is handmade and unique. Colors in the photos may vary slightly depending on your screen. Before closing a sale we confirm in writing the piece, its measurements and the final price.",
        ],
      },
      {
        titulo: "Governing law",
        parrafos: [
          "Governing law and courts: [RELLENAR: ley aplicable y tribunales competentes, según indique el abogado]",
        ],
      },
    ],
  },

  {
    slug: "privacidad",
    titulo: "Privacy policy",
    bajada: "What data we process, why, and how to exercise your rights.",
    secciones: [
      {
        titulo: "Who processes your data",
        lista: [
          `Controller: ${TITULAR}`,
          `Tax ID: ${RUC}`,
          `Address: ${DOMICILIO}`,
          `Email for any privacy matter: ${EMAIL}`,
        ],
        despues: [
          "We are a gallery established in Panama. Because we offer and ship pieces to people living in the European Union, we apply the General Data Protection Regulation (GDPR) to their data, in addition to Panama's Law 81 of 2019.",
          "Representative in the EU: [RELLENAR: nombre y contacto del representante en la UE, si hace falta]",
        ],
      },
      {
        titulo: "What data we process",
        parrafos: [
          "This website has no forms, sign-up or analytics tools: browsing it does not give us your name or email. The only data we receive while you browse is technical:",
        ],
        lista: [
          "Server logs: your IP address, your browser and the pages requested. Our hosting provider (Vercel) keeps them so the website works and stays secure.",
          "A language cookie, only if you choose a language different from your browser's. Details in the cookie policy.",
          "If you press “Show map” on the Visit us page, Google receives your IP address and may set its cookies. Until you press it, nothing from Google is loaded.",
        ],
        despues: [
          "If you write to us by WhatsApp or email, we process the data you give us: your name, your phone number or email and what you write. If you buy, also your shipping address and the details needed for payment and the invoice. [RELLENAR: confirmar qué datos se piden en una compra y dónde se guardan: WhatsApp, hoja de cálculo, programa de facturación…]",
        ],
      },
      {
        titulo: "What we use it for and on what legal basis",
        tabla: {
          cabecera: ["Purpose", "Legal basis (GDPR)"],
          filas: [
            ["Answering your questions about a piece or a visit", "Steps taken at your request before a contract (art. 6.1.b)"],
            ["Handling your purchase, payment and shipping", "Performance of the sales contract (art. 6.1.b)"],
            ["Keeping invoices and accounting records", "[RELLENAR: base legal que indique el abogado (la nota proponía interés legítimo, art. 6.1.f)]"],
            ["Keeping the website running and secure (server logs)", "Legitimate interest (art. 6.1.f)"],
            ["Showing you the Google map when you ask for it", "Your consent, by pressing “Show map” (art. 6.1.a)"],
          ],
        },
        despues: [
          "We do not send you advertising or newsletters. We make no automated decisions and do not profile you.",
        ],
      },
      {
        titulo: "How long we keep it",
        lista: [
          "Enquiries that do not end in a purchase: [RELLENAR: plazo, por ejemplo hasta X meses después de la última conversación].",
          "Purchase data: for as long as the relationship lasts and, afterwards, for the time the law requires for invoices and claims. [RELLENAR: plazo según la normativa fiscal de Panamá].",
          "Server logs: for as long as the hosting provider keeps them. [RELLENAR: comprobar el plazo en el plan de Vercel contratado.]",
        ],
      },
      {
        titulo: "Who we share it with",
        tabla: {
          cabecera: ["Who", "What for", "Where"],
          filas: [
            ["Vercel Inc.", "Website hosting and server logs", "United States and other countries"],
            ["WhatsApp (Meta)", "If you write to us on WhatsApp, the conversation goes through their service", "Several countries, according to WhatsApp's policy [RELLENAR: ¿WhatsApp normal o WhatsApp Business?]"],
            ["DHL", "Delivering your order: name, address and phone number", "Panama, transit and destination country"],
            ["[RELLENAR: banco o servicio de pago]", "Collecting payment", "[RELLENAR]"],
            ["[RELLENAR: gestor o contable, si lo hay]", "Bookkeeping", "Panama"],
            ["Google", "Only if you press “Show map”: displaying the map", "United States and other countries"],
          ],
        },
        despues: [
          "We do not sell your data or share it for advertising.",
          "Transfers outside the EU: your data reaches Panama, which has no adequacy decision from the European Commission, and the providers in the table.",
        ],
      },
      {
        titulo: "Your rights",
        parrafos: [
          "At any time you can ask us to:",
        ],
        lista: [
          "Show you what data we hold about you (access).",
          "Correct it if it is wrong (rectification).",
          "Delete it (erasure).",
          "Stop using it, or use it only for something specific (objection and restriction).",
          "Give it to you in a format you can take elsewhere (portability).",
          "Withdraw your consent, for example for the map, without affecting what was done before.",
        ],
        despues: [
          `How to ask: write to us at ${EMAIL} saying which right you want to exercise and one detail we can find you by (for example, the phone number you wrote to us from). We will only ask for something more to check it is you if we have reasonable doubts. We reply within one month at most, which we may extend by two more months if the request is complex; in that case we let you know within the first month. It is free.`,
          "If you think we have not handled your request properly, you can complain to the data protection authority in your country. In Spain it is the Agencia Española de Protección de Datos (www.aepd.es).",
        ],
      },
      {
        titulo: "Minors",
        parrafos: [
          "This website and our sales are not aimed at children under 14, and we do not knowingly process their data. If you are a parent or guardian and believe your child has written to us, let us know and we will delete their data.",
        ],
      },
      {
        titulo: "Security",
        parrafos: [
          "The website is always served over an encrypted connection (HTTPS) and the collection database holds no personal data. [RELLENAR: medidas para los datos de clientes que se guardan fuera de la web, por ejemplo, quién tiene acceso al teléfono y a las hojas de cálculo.]",
        ],
      },
      {
        titulo: "Changes to this policy",
        parrafos: [
          `If we change this policy, we will publish the new version here with its date. Last updated: ${ACTUALIZADO_EN}.`,
        ],
      },
    ],
  },

  {
    slug: "cookies",
    titulo: "Cookie policy",
    bajada: "This website barely uses cookies. Here is the full list.",
    secciones: [
      {
        titulo: "What a cookie is",
        parrafos: [
          "A cookie is a small file a website stores in your browser to remember something, for example the language you chose.",
        ],
      },
      {
        titulo: "Cookies this website uses",
        tabla: {
          cabecera: ["Name", "Set by", "What for", "How long it lasts"],
          filas: [
            ["NEXT_LOCALE", "This website", "Remembering the language you chose when it is not your browser's. It is technical: without it, the website would show you the other language.", "Until you close your browser"],
            ["Google cookies (for example NID)", "Google", "Only if you press “Show map” on Visit us: displaying the map and whatever Google states in its policy", "Set by Google [RELLENAR: lista exacta y duración, comprobada con el navegador al cargar el mapa]"],
          ],
        },
        despues: [
          "We do not use analytics, advertising or social media cookies. The WhatsApp buttons are ordinary links: they load nothing from WhatsApp until you press them.",
        ],
      },
      {
        titulo: "Why we do not show you a cookie banner",
        parrafos: [
          "The language cookie is technical and serves something you ask for, so it does not need your consent. The Google map would need it, which is why it does not load on its own: it only appears when you press “Show map”, and you have to press it on every visit.",
        ],
      },
      {
        titulo: "How to delete or block them",
        parrafos: [
          "You can delete or block cookies in your browser settings. If you block the language cookie, the website will still work, but it may show you your browser's language.",
          "Google's cookie policy: policies.google.com/technologies/cookies",
        ],
      },
    ],
  },

  {
    slug: "condiciones",
    titulo: "Terms of sale and use",
    bajada: "How to buy a piece, what it costs in total and how it reaches you.",
    secciones: [
      {
        titulo: "What we offer",
        parrafos: [
          `${TITULAR} sells baskets handwoven by Wounaan and Emberá artisans from the Darién, in the shop in Casco Antiguo and at a distance. This website is informative: it shows the collection, but distance purchases are agreed by WhatsApp (${WHATSAPP}) or email (${EMAIL}).`,
          "Using the website is free and needs no account, so there is nothing to unsubscribe from. If you wrote to us and do not want us to keep the conversation, ask us to delete it (see the privacy policy).",
        ],
      },
      {
        titulo: "How to buy at a distance",
        lista: [
          "You write to us about the piece you are interested in.",
          "We confirm it is available and send you in writing: the piece, its measurements, the price, shipping, the total price, the payment method, the delivery time and your right to return it.",
          "If you agree, you pay and we send you the order confirmation in writing (WhatsApp or email).",
          "We hold the piece for you from the moment we receive payment. [RELLENAR: ¿reservan antes del pago? ¿por cuánto tiempo?]",
        ],
      },
      {
        titulo: "Total price, no surprises",
        parrafos: [
          "Before you pay, we give you the final price with everything we will charge:",
        ],
        lista: [
          "Price of the piece. [RELLENAR: moneda (USD) y si incluye ITBMS.]",
          "DHL shipping to your address. [RELLENAR: cómo se calcula y si se cobra aparte.]",
          "Taxes and customs on arrival in the EU: [RELLENAR: si los paga la galería (envío con impuestos pagados) o los pagas tú a DHL al recibir el paquete. Si los pagas tú, te diremos antes de la compra que existen y una estimación.]",
        ],
        despues: [
          "There are no charges we have not told you about before payment.",
        ],
      },
      {
        titulo: "How to pay",
        parrafos: ["[RELLENAR: formas de pago aceptadas (transferencia, enlace de pago, tarjeta en tienda…) y el proveedor que las procesa.]"],
      },
      {
        titulo: "Shipping and delivery",
        parrafos: [
          "We ship worldwide with DHL. [RELLENAR: plazo habitual de entrega en la UE y cómo se embala la pieza.] We send you the tracking number when we ship it.",
          "While the piece is in transit, the risk is ours: if it is lost or arrives damaged, we refund you or work out a solution with you. It becomes yours when you (or someone you name) receive it.",
        ],
      },
      {
        titulo: "Guarantee",
        parrafos: [
          "Every basket is handmade: small irregularities in the weave and color differences from the photo are part of the piece, not defects. If the piece arrives with a defect or is not the one we agreed on, you have the legal guarantee your country's law gives you.",
        ],
      },
      {
        titulo: "Returns",
        parrafos: ["You have 14 days to return a distance purchase. All the details, with the form, are in the returns policy."],
      },
      {
        titulo: "Complaints",
        parrafos: [
          `If something has gone wrong, write to us at ${EMAIL}.`,
        ],
      },
      {
        titulo: "Governing law",
        parrafos: [
          "Governing law and courts: [RELLENAR: ley aplicable y tribunales competentes, según indique el abogado]",
        ],
      },
    ],
  },

  {
    slug: "devoluciones",
    titulo: "Returns and withdrawal",
    bajada: "If you buy at a distance, you have 14 days to change your mind.",
    secciones: [
      {
        titulo: "Your right to withdraw",
        parrafos: [
          "If you bought at a distance (by WhatsApp or email) and you are a consumer, you can withdraw from the purchase without giving any reason within 14 calendar days from the day you, or a person you name (other than the carrier), receive the piece.",
          `To do so, let us know before the period ends with a clear message by email (${EMAIL}) or WhatsApp (${WHATSAPP}). You can use the form below, but you do not have to. It is enough for your message to be sent before the 14 days are up.`,
        ],
      },
      {
        titulo: "What happens next",
        lista: [
          "We refund everything you paid, including standard shipping to your home, within 14 days at most from when you notify us. We use the same payment method you used, unless we agree on another one at no cost to you.",
          "We may wait until we receive the piece, or until you show us you have sent it, before refunding you.",
          "You must send us the piece within 14 days at most from when you notify us, to: " + DOMICILIO + ".",
          "You pay for the return shipping. [RELLENAR: confirmar; si lo paga la galería, cambiar esta línea. Por el tamaño y la fragilidad de algunas piezas, indicar una estimación de su coste.]",
          "You are only liable if the piece loses value because you handled it more than needed to look at it and check it. Pack it well: it is fragile.",
        ],
      },
      {
        titulo: "When there is no right of withdrawal",
        lista: [
          "Commissions made to your measurements or with a design you asked for. [RELLENAR: confirmar si la galería acepta encargos.]",
          "Purchases made in person in the shop: the law gives no right of withdrawal. [RELLENAR: política propia de la tienda para cambios o devoluciones, si la hay.]",
        ],
        despues: [
          "A basket being unique or handmade does not exclude it: if you bought it at a distance, you can return it.",
        ],
      },
      {
        titulo: "Withdrawal form",
        parrafos: [
          "Copy this text, fill it in and send it to us by email or WhatsApp:",
        ],
        lista: [
          `To: ${TITULAR}, ${DOMICILIO}, ${EMAIL}`,
          "I hereby give notice that I withdraw from my contract for the purchase of the following piece: ____",
          "Ordered on: ____ / Received on: ____",
          "Name: ____",
          "Address: ____",
          "Signature (only if sent on paper): ____",
          "Date: ____",
        ],
      },
    ],
  },
];
