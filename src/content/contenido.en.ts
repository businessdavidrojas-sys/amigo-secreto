// English version of the Descubre, Nosotros and Visítanos texts.
// Translations of the Spanish text in contenido.ts, approved by the gallery.
// Bracketed items stay as they are.

import type { Tema } from "./contenido";

export const temasEn: Tema[] = [
  {
    slug: "el-darien-de-donde-nace-cada-canasta",
    titulo: "The Darién: where every basket begins",
    bajada: "A roadless jungle, where rivers serve as roads and each basket travels for days before reaching the city.",
    cifra: { valor: "More than 4,000 mm", texto: "of rain a year, about four times what Chicago gets." },
    secciones: [
      {
        titulo: "The largest province, the least populated",
        parrafos: [
          "The Darién covers the eastern tip of Panama, next to Colombia. It is the country's largest province and, at the same time, one of the least populated. Almost all of its territory is lowland tropical rainforest, much of it still intact.",
        ],
      },
      {
        titulo: "One of the richest forests on the continent",
        parrafos: [
          "More than 400 bird species have been recorded there: macaws, toucans, quetzals and the harpy eagle, Panama's national bird. Jaguars, tapirs, anteaters and poison dart frogs also live there. Darién National Park is a World Heritage Site and a Biosphere Reserve. Many of these species end up woven into the baskets.",
        ],
      },
      {
        titulo: "Where the road ends",
        parrafos: [
          "The Pan-American Highway runs from Alaska to Patagonia, but it stops at Yaviza, in the heart of the Darién. Beyond it begins the Darién Gap, where no road reaches. From there, everything moves by river, in piraguas: canoes carved from a single tree trunk that now carry outboard motors.",
        ],
      },
      {
        titulo: "Why it matters for your basket",
        parrafos: [
          "Reaching the communities takes hours by river, and the fiber has to be found farther and farther away. Every piece you see here made that journey.",
        ],
      },
    ],
    enlaces: [{ texto: "See baskets with birds and animals of the Darién", href: "/coleccion" }],
  },
  {
    slug: "wounaan-y-embera",
    titulo: "Wounaan and Emberá: two peoples, two languages",
    bajada: "For centuries both were called by a single name. They are two distinct peoples who share the forest, the river and the craft.",
    cifra: { valor: "Only 35%", texto: "of the vocabulary is shared between the Wounaan and Emberá languages." },
    secciones: [
      {
        titulo: "A mistaken name",
        parrafos: [
          "For a long time both peoples were called \"chocoes\", after the Colombian Chocó region they came from. In 1968, a team of linguists discovered that they actually spoke two languages that cannot understand each other. Since then they have been known by their own names: Wounaan and Emberá.",
        ],
      },
      {
        titulo: "They came from Colombia, following the river",
        parrafos: [
          "The Emberá began arriving in the Darién about three centuries ago; the Wounaan much more recently. For them the border did not exist: they moved within the same forest, looking for fertile land. Today there are communities of both peoples on both sides.",
        ],
      },
      {
        titulo: "Life in the community",
        parrafos: [
          "Houses are raised on posts of black palm wood, with tall leaf roofs and no walls, so the breeze can pass through. People fish in the river every day and grow plantain, yam, fruit and sugarcane. Women wear the paruma, a very colorful cloth skirt, and many paint designs on their skin with jagua.",
        ],
      },
      {
        titulo: "Different, yet close",
        parrafos: [
          "They share customs, marry one another, and many villages are mixed. Among themselves they usually speak Spanish, because few people master the other's language. Young people are bilingual; many elders speak only their own language.",
        ],
      },
    ],
    enlaces: [
      { texto: "See Wounaan baskets", href: "/coleccion?etnia=wounaan" },
      { texto: "See Emberá baskets", href: "/coleccion?etnia=embera" },
    ],
  },
  {
    slug: "de-palma-a-canasta",
    titulo: "From palm to basket: chunga, nahuala and dyes",
    bajada: "Two forest plants and three natural dyes. This is where the raw material of a Hosig Di begins.",
    cifra: { valor: "1 hectare of forest", texto: "yields chunga for only two small baskets a year." },
    secciones: [
      {
        titulo: "Chunga: a fiber that defends itself",
        parrafos: [
          "Chunga comes from the black palm (Astrocaryum standleyanum), a tree up to 12 meters tall with a trunk covered in black spines up to 20 cm long. No one can climb it, so the whole palm often has to be cut to get only the new leaf from the center. A small basket may need the fiber of several trees. It is so strong that it was once used to make rope.",
        ],
      },
      {
        titulo: "How it is prepared",
        parrafos: [
          "The weaver sits on the ground with her legs stretched out, opens the leaf toward her and, with a small knife, splits it into very fine strips. Then she soaks them in soapy water overnight to clean them and dries them in the sun. They must be fresh: otherwise they break while weaving.",
        ],
      },
      {
        titulo: "Nahuala: the heart of the spiral",
        parrafos: [
          "Inside each coil runs the nahuala (Carludovica palmata), the same fiber used for Panama hats. It cannot be seen, but it sets the thickness: an ordinary basket carries 10 or 12 strands per coil; the finest, sometimes just one.",
        ],
      },
      {
        titulo: "The colors come from the forest",
        parrafos: [],
        lista: [
          { lead: "Black, from jagua.", texto: "The green fruit of the jagua tree gives a dye that turns bluish black within hours. It is the same one used to paint the skin." },
          { lead: "Brown or black, from cocobolo.", texto: "The chunga is boiled with shavings of this wood and then buried in mud, where it darkens." },
          { lead: "Red, from achiote.", texto: "The red seeds of the fruit are dried and ground; the fiber is soaked in the liquid." },
        ],
      },
      {
        titulo: "A fiber that is becoming scarce",
        parrafos: [
          "From there, each family combines plants in its own way. Many recipes are never shared outside the home.",
          "Deforestation, land conflicts and the way it is harvested make chunga scarce and more expensive. Today many weavers buy it from gatherers who travel for hours by boat to sell it.",
        ],
      },
    ],
    enlaces: [{ texto: "See baskets dyed with jagua and achiote", href: "/coleccion" }],
  },
  {
    slug: "como-se-teje-una-hosig-di",
    titulo: "How a Hosig Di is woven",
    bajada: "No sketches, just a needle and thousands of coils. A large basket can take up to three years.",
    cifra: { valor: "3 days", texto: "can pass while a weaver completes a single coil of a large basket." },
    secciones: [
      {
        titulo: "It all starts in the mind",
        parrafos: [
          "Before the first stitch, the weaver has already decided the size, the shape, the colors, how much fiber she needs and where each figure will go. She draws nothing. And because the basket is curved, every figure has to adjust coil by coil: the same motif takes more or fewer stitches depending on its height.",
        ],
      },
      {
        titulo: "A knot and a spiral",
        parrafos: [
          "Everything starts with a knot in a pair of nahuala strands. Around that knot, with a needle, the chunga is sewn very tightly and a spiral forms, growing coil by coil, each one sewn to the one before. This creates the flat base and then the walls. The colored threads stay hidden inside the spiral until the design needs them, which is why the inside is also clean.",
        ],
      },
      {
        titulo: "Two stitches",
        parrafos: [],
        lista: [
          { lead: "Peine (or silk):", texto: "leaves a smooth surface. It is the most difficult and the one that takes the most time." },
          { lead: "Escalera (or ridged):", texto: "leaves the surface in relief, in lines." },
        ],
      },
      {
        titulo: "Concentration and silence",
        parrafos: [
          "Weavers say the hardest part is spreading the design well over the curve. You have to count stitches all the time, so many prefer to weave alone: you cannot chat and keep count at once. They weave for much of the day, between household chores and caring for their children, and keep the basket in a pillowcase so it does not get dirty.",
        ],
      },
      {
        titulo: "How long a basket takes",
        parrafos: [
          "A small piece can be ready in a week. The largest ones take up to three years. The walls are so tight that if you hold the basket up to the light, not a single ray gets through.",
        ],
      },
    ],
    datoCurioso:
      "In Puerto Lara, weavers first wrap the nahuala with a wider strip, like a fine rope, and weave over it. They say this leaves the surface smoother.",
    enlaces: [{ texto: "See baskets with peine stitch", href: "/coleccion" }],
  },
  {
    slug: "como-nacio-un-arte-nuevo",
    titulo: "How a new art was born",
    bajada: "The fine baskets are only about forty years old. This is the story of how a household custom became an art.",
    cifra: { valor: "5 dollars", texto: "is what a whole bag of baskets sometimes sold for at the beginning." },
    secciones: [
      {
        titulo: "Before: baskets for keeping jewelry",
        parrafos: [
          "Wounaan women had always woven small chunga baskets, with a lid and a strap to hang them from a post in the house. They were simple, with almost no dye or design, and were used to keep small, valuable things.",
        ],
      },
      {
        titulo: "A linguist who saw something more",
        parrafos: [
          "In the early 1970s, the linguist Ron Binder went to live in Aruza, near the Tuira River, to study the Wounaan language. He saw those baskets and thought that, if they were refined, they could bring income to the women. He and his wife encouraged them to improve their technique and to sell in the former Canal Zone.",
        ],
      },
      {
        titulo: "Learning what art is",
        parrafos: [
          "At first the baskets were sold by size, so they kept getting bigger. Lids and straps disappeared, and animals appeared, because they sold best. It took years to understand that the buyer was not looking for a useful basket, but for a beautiful piece for her home.",
        ],
      },
      {
        titulo: "Fairs, galleries and markets",
        parrafos: [
          "In the 1980s and 1990s, the trader Llori Gibson and other women organized fairs and then opened a gallery in Balboa. They paid well for good work and taught what makes a basket excellent. When the Americans left the Canal Zone, the market passed into the hands of the Wounaan and Emberá themselves, and of traders such as Mr. Erasmo.",
        ],
      },
      {
        titulo: "Today",
        parrafos: [
          "The government runs classes in the communities, for beginners and for master weavers, shared between both peoples. The best weavers are known in every village, and the baskets keep improving year after year.",
        ],
      },
    ],
    enlaces: [{ texto: "Learn our story", href: "/nosotros" }],
  },
  {
    slug: "las-mujeres-detras-de-cada-pieza",
    titulo: "The women behind every piece",
    bajada: "Weaving gave many women of the Darién something they did not have before: their own money.",
    cifra: { valor: "From age 7", texto: "some girls begin to weave." },
    secciones: [
      {
        titulo: "A craft passed from mother to daughter",
        parrafos: [
          "By tradition, weaving is women's work. The technique is learned at home, from a mother, grandmother or aunt, often starting with useful baskets before moving on to fine ones.",
        ],
      },
      {
        titulo: "From husband to weaver",
        parrafos: [
          "At first, it was the husband who took the basket to sell and received the money. Galleries and traders began to negotiate directly with the artisans. Over the years this changed the balance of power within families: today the weavers control what they earn, and in many homes they are the main source of income.",
        ],
      },
      {
        titulo: "Prestige in the community",
        parrafos: [
          "In every village everyone knows who the great weavers are. Some keep albums with photos of their best pieces. Being a good weaver earns respect and, more and more, a career.",
        ],
      },
      {
        titulo: "Men too",
        parrafos: [
          "Because the craft pays, some men, who once carved wood or tagua, now weave. In Vista Alegre, a Wounaan community, there are already about twenty.",
        ],
      },
      {
        titulo: "What your purchase means",
        parrafos: [
          "In the Darién there are almost no salaried jobs. Buying a basket directly from the person who wove it is income for a family that still lives in the forest, without having to leave it or give up its culture.",
        ],
      },
    ],
    enlaces: [{ texto: "See baskets by weaver", href: "/coleccion" }],
  },
  {
    slug: "guia-del-coleccionista",
    titulo: "Collector's guide",
    bajada: "What an expert looks at before choosing a basket. It helps here and anywhere else.",
    cifra: { valor: "More than 30 stitches per inch", texto: "is what a good basket has. The exceptional ones pass 80." },
    secciones: [
      {
        titulo: "Buy it because you love it",
        parrafos: [
          "These baskets are not an investment to resell. Choose one you cannot stop looking at, and that you will enjoy every day in your home.",
        ],
      },
      {
        titulo: "Look at it from a distance",
        parrafos: [],
        lista: [
          { texto: "Does the design stand out? Are the colors clear and well contrasted?" },
          { texto: "Is the surface covered with design and well balanced?" },
          { texto: "Are the colors even from top to bottom? If a weaver runs out of fiber of one color, she almost never manages to match it." },
        ],
      },
      {
        titulo: "Look at it up close",
        parrafos: [],
        lista: [
          { texto: "The figures should be well spaced, with no large gaps and no crowded elements at the end." },
          { texto: "The shape should be symmetrical: turn it slowly and look at it from every side." },
          { texto: "The surface should be smooth, with no coils sticking out." },
          { texto: "The stitches should be straight, even and perpendicular to the spiral, so the design does not look crooked." },
          { texto: "Hold it up to the light: nothing should get through. When you touch it, it should feel firm." },
        ],
      },
      {
        titulo: "Stitches per inch",
        parrafos: [
          "A good basket goes past 30 stitches per inch; many reach 50 or 60, and a few weavers achieve 80, 90 or even 100. But do not rely on that number alone: the design and the finish matter just as much.",
        ],
      },
      {
        titulo: "Can they hold water?",
        parrafos: [
          "Technically yes, but do not test it. Water can damage the dyes and weaken the fiber as it dries. They were never made for that, although people sometimes claim otherwise.",
        ],
      },
      {
        titulo: "An exception worth making",
        parrafos: [
          "Baskets made by girls who are still learning, or by older weavers who can no longer see well, are sometimes not perfect. Buying them encourages the teachers of the future and helps those who need it most, without any charity involved.",
        ],
      },
    ],
    enlaces: [{ texto: "See the collection", href: "/coleccion" }],
  },
  {
    slug: "como-cuidar-tu-canasta",
    titulo: "How to care for your basket",
    bajada: "Well cared for, a basket can last for generations.",
    secciones: [
      {
        titulo: "Where to keep it",
        parrafos: [],
        lista: [
          { texto: "Away from direct light, sunlight and lamps: they fade the colors." },
          { texto: "In a place with low, stable humidity, to prevent mold and insects." },
          { texto: "On a flat surface that supports it evenly. Never hung by its edge." },
          { texto: "Never in the kitchen: airborne grease sticks to it and cannot be removed without damage." },
        ],
      },
      {
        titulo: "If a fine powder appears underneath",
        parrafos: [
          "It may be woodworm, a beetle that eats the fiber. Separate it from the others, wrap it in plastic and leave it in the freezer for a week. Then remove the dust with a soft, new brush.",
        ],
      },
      {
        titulo: "Routine cleaning",
        parrafos: [],
        lista: [
          { texto: "A soft brush or a gentle vacuum, about 10 cm away." },
          { texto: "Touch it as little as possible: the oils from your hands build up." },
          { texto: "No varnish, oil or water. If it needs restoration, leave it to a professional." },
        ],
      },
      {
        titulo: "If you have several",
        parrafos: [
          "Rotate the ones you display and store the rest in archival boxes, away from light. Note the details of each one: weaver, community and year. Over time, you will be glad you did.",
        ],
      },
    ],
    enlaces: [{ texto: "See the collection", href: "/coleccion" }],
  },
  {
    slug: "las-mejores-canastas-del-mundo",
    titulo: "The best baskets in the world?",
    bajada: "A bold claim. This is what backs it up.",
    cifra: { valor: "1996", texto: "the year a museum curator described them as among the finest he had ever seen." },
    secciones: [
      {
        titulo: "An expert's opinion",
        parrafos: [
          "In 1996, Dr. Andrew Hunter Whiteford, a basketry specialist and curator of the Wheelwright Museum in Santa Fe, New Mexico, said that Wounaan baskets were not only creative but among the most technically refined he had seen. They have improved a great deal since then.",
        ],
      },
      {
        titulo: "Alongside the great traditions of the world",
        parrafos: [],
      },
      {
        titulo: "The conclusion",
        parrafos: [
          "Compared as a group, Wounaan and Emberá weavers master technique, color and design at once, and never stop pushing themselves. That is why it can be said, with good reason, that they make some of the best baskets in the world.",
        ],
      },
    ],
    tabla: {
      encabezados: ["Tradition", "What stands out", "Where the Hosig Di goes further"],
      filas: [
        ["Hopi (USA)", "Vivid colors, ceremonial designs", "Total freedom of design and finer stitching"],
        ["Navajo (USA)", "Contemporary designs with traditional roots", "Much smaller stitches, more detail"],
        ["Nantucket (USA)", "Impeccable weaving", "Adds surface design, and every piece is unique"],
        ["Asian bamboo", "Very delicate weaving", "Complex designs, where there are almost none"],
        ["Ikebana (Japan)", "Complex forms", "Masters form, color and design at the same time"],
        ["Botswana", "Tight weaving, natural dyes", "Every element taken one step further"],
        ["Zulu (South Africa)", "Innovation, colored wire", "Finer stitching, more detailed design"],
      ],
    },
    enlaces: [{ texto: "See the collection", href: "/coleccion" }],
  },
];

// Translation of the text approved by Mr. Erasmo Rojas.
export const nosotrosEn = {
  titulo: "From the Tuira River to Casco Antiguo",
  bajada: "We are a family gallery that has worked hand in hand with Wounaan and Emberá weavers since 2001.",
  secciones: [
    {
      titulo: "How it began",
      parrafos: [
        "Erasmo Rojas came to Panama from Peru in 2001, after years as a sailor. Here he discovered the baskets of the Darién and began visiting the communities along the Tuira River to meet the people who wove them. He came from humble origins and understood early on how hard it was for weavers to live from their work.",
      ],
    },
    {
      titulo: "The first trip",
      parrafos: [
        "On his first trip, nobody came out of their homes: people calmly watched the newcomer. In the end one weaver came over with a basket, then another, and another. He returned to the city with two bags of baskets and the beginning of a relationship that has now lasted more than two decades.",
      ],
    },
    {
      titulo: "How we work",
      parrafos: [],
      lista: [
        { lead: "Direct, with no middlemen.", texto: "We keep traveling to the communities, and many weavers come to our shop to offer their work." },
        { lead: "With all the Indigenous peoples of Panama.", texto: "We work with artisans from every community in the country. This page begins with the Wounaan and Emberá baskets." },
        { lead: "The design belongs to them.", texto: "We do not tell anyone what to weave. Each basket is the idea of the person who makes it." },
        { lead: "We look after the fiber.", texto: "When chunga is scarce, we buy it in the Darién and pass it on at cost to city weavers who have no access to the forest. We also test designs and fibers that use less chunga." },
      ],
    },
    {
      titulo: "We appear in a book",
      parrafos: [
        "Our way of working is told in The Best Baskets in the World, a book about Hosig Di baskets, their weavers and the people who bring them to the world.",
      ],
    },
    {
      titulo: "The weavers (coming soon)",
      parrafos: [
        "Very soon we will introduce the weavers here by name, community and work, always with their permission.",
      ],
    },
  ],
};

export const visitanosEn = {
  titulo: "Come see the baskets in person",
  texto:
    "We are in Casco Antiguo, Panama City. In the shop you can see up close how fine each stitch is, ask us about any piece, and learn the stories behind them.",
  datos: [
    { dato: "Address", texto: "Calle Primera, building 844, Casco Antiguo, Panama City" },
    { dato: "Hours", texto: "Every day, 9:00 a.m. – 7:00 p.m." },
    { dato: "WhatsApp", texto: "+507 6659-0759" },
    { dato: "Email", texto: "panama_business@hotmail.com" },
    { dato: "Instagram", texto: "@galeriadearteindigena" },
    { dato: "Shipping", texto: "We ship worldwide with DHL" },
    { dato: "Languages", texto: "We serve you in Spanish and English" },
  ],
  // Por nombre: en el mapa incrustado, Google no reconoce "place_id:" y mostraba el mapa sin la galería.
  mapaUrl: "https://www.google.com/maps?q=Galer%C3%ADa+de+Arte+Ind%C3%ADgena,+Casco+Antiguo,+Panam%C3%A1&output=embed&hl=en",
  mapaEnlace: "https://www.google.com/maps/search/?api=1&query=Galer%C3%ADa+de+Arte+Ind%C3%ADgena&query_place_id=ChIJHxevnzSvrI8RxeLNRY8QalY",
  lejos:
    "Not in Panama? Write to us on WhatsApp or by email. We will send you photos and measurements of any basket and ship it with DHL, wherever you are.",
};
