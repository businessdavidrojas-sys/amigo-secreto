// Textos de Descubre, Nosotros y Visítanos, tomados de docs/contenido.md.
// Los datos entre [corchetes] son faltantes y se muestran tal cual.
// La versión en inglés está en contenido.en.ts; usa contenidoPara(locale).

import { nosotrosEn, temasEn, visitanosEn } from "./contenido.en";

export type Lista = { lead?: string; texto: string }[];

export type Seccion = {
  titulo: string;
  parrafos: string[];
  lista?: Lista;
};

export type Tema = {
  slug: string;
  titulo: string;
  bajada: string;
  cifra?: { valor: string; texto: string };
  secciones: Seccion[];
  tabla?: { encabezados: string[]; filas: string[][] };
  datoCurioso?: string;
  enlaces: { texto: string; href: string }[];
};

export const temas: Tema[] = [
  {
    slug: "el-darien-de-donde-nace-cada-canasta",
    titulo: "El Darién: de dónde nace cada canasta",
    bajada: "Una selva sin carreteras, donde los ríos hacen de camino y cada canasta viaja días antes de llegar a la ciudad.",
    cifra: { valor: "Más de 4,000 mm", texto: "de lluvia al año, unas cuatro veces lo que llueve en Chicago." },
    secciones: [
      {
        titulo: "La provincia más grande, la menos poblada",
        parrafos: [
          "El Darién ocupa el extremo oriental de Panamá, pegado a Colombia. Es la provincia más extensa del país y, al mismo tiempo, una de las que menos gente tiene. Casi todo su territorio es selva tropical de tierras bajas, mucha todavía intacta.",
        ],
      },
      {
        titulo: "Una de las selvas más ricas del continente",
        parrafos: [
          "Ahí se han visto más de 400 especies de aves: guacamayas, tucanes, quetzales y el águila harpía, el ave nacional de Panamá. También viven jaguares, tapires, osos hormigueros y ranas venenosas. El Parque Nacional Darién es Patrimonio de la Humanidad y Reserva de la Biosfera. Muchas de esas especies terminan tejidas en las canastas.",
        ],
      },
      {
        titulo: "Donde se acaba la carretera",
        parrafos: [
          "La Panamericana va de Alaska a la Patagonia, pero se corta en Yaviza, en pleno Darién. Más allá empieza el Tapón del Darién, donde no entra ninguna carretera. Desde ahí todo se mueve por río, en piraguas: canoas talladas en un solo tronco que hoy llevan motor fuera de borda.",
        ],
      },
      {
        titulo: "Por qué importa para tu canasta",
        parrafos: [
          "Llegar a las comunidades toma horas de río, y la fibra cada vez hay que buscarla más lejos. Cada pieza que ves aquí recorrió ese camino.",
        ],
      },
    ],
    enlaces: [{ texto: "Ver canastas con aves y animales del Darién", href: "/coleccion" }],
  },
  {
    slug: "wounaan-y-embera",
    titulo: "Wounaan y Emberá: dos pueblos, dos lenguas",
    bajada: "Durante siglos los llamaron por un solo nombre. Son dos pueblos distintos que comparten selva, río y oficio.",
    cifra: { valor: "Solo 35 %", texto: "del vocabulario es común entre la lengua wounaan y la emberá." },
    secciones: [
      {
        titulo: "Un error de nombre",
        parrafos: [
          "Por mucho tiempo a ambos pueblos se les llamó \"chocoes\", por la región del Chocó colombiano de donde llegaron. En 1968, un equipo de lingüistas descubrió que en realidad hablaban dos lenguas que no se entienden entre sí. Desde entonces se les reconoce por sus propios nombres: Wounaan y Emberá.",
        ],
      },
      {
        titulo: "Llegaron de Colombia, siguiendo el río",
        parrafos: [
          "Los Emberá empezaron a llegar al Darién hace unos tres siglos; los Wounaan, mucho más recientemente. Para ellos la frontera no existía: se movían dentro de la misma selva buscando tierra fértil. Hoy hay comunidades de ambos pueblos a los dos lados.",
        ],
      },
      {
        titulo: "La vida en la comunidad",
        parrafos: [
          "Las casas se levantan sobre pilotes de madera de palma negra, con techos altos de hoja y sin paredes, para que corra la brisa. Se pesca a diario en el río, se siembra plátano, ñame, frutas y caña. Las mujeres usan la paruma, una falda de tela muy colorida, y muchas se pintan diseños en la piel con jagua.",
        ],
      },
      {
        titulo: "Distintos, pero cercanos",
        parrafos: [
          "Comparten costumbres, se casan entre sí y muchas aldeas son mixtas. Entre ellos suelen hablar en español, porque pocas personas dominan la lengua del otro. Los jóvenes son bilingües; muchos mayores hablan solo su lengua.",
        ],
      },
    ],
    enlaces: [
      { texto: "Ver canastas Wounaan", href: "/coleccion?etnia=wounaan" },
      { texto: "Ver canastas Emberá", href: "/coleccion?etnia=embera" },
    ],
  },
  {
    slug: "de-palma-a-canasta",
    titulo: "De palma a canasta: chunga, nahuala y tintes",
    bajada: "Dos plantas de la selva y tres tintes naturales. Así nace la materia prima de una Hosig Di.",
    cifra: { valor: "1 hectárea de selva", texto: "da chunga para apenas dos canastas pequeñas al año." },
    secciones: [
      {
        titulo: "La chunga: una fibra que se defiende",
        parrafos: [
          "La chunga sale de la palma negra (Astrocaryum standleyanum), un árbol de hasta 12 metros con el tronco cubierto de espinas negras de hasta 20 cm. Nadie puede trepar, así que muchas veces hay que cortar la palma entera para sacar solo la hoja nueva del centro. Una canasta pequeña puede necesitar la fibra de varios árboles. Es tan fuerte que antes se usaba para hacer sogas.",
        ],
      },
      {
        titulo: "Cómo se prepara",
        parrafos: [
          "La tejedora se sienta en el suelo con las piernas estiradas, abre la hoja hacia ella y, con un cuchillo pequeño, la divide en tiras finísimas. Después las deja en agua con jabón toda la noche para aclararlas y las seca al sol. Tiene que estar fresca: si no, se quiebra al tejer.",
        ],
      },
      {
        titulo: "La nahuala: el corazón de la espiral",
        parrafos: [
          "Por dentro de cada vuelta va la nahuala (Carludovica palmata), la misma fibra del sombrero Panamá. No se ve, pero marca el grosor: una canasta común lleva 10 o 12 hebras por vuelta; las más finas, a veces una sola.",
        ],
      },
      {
        titulo: "Los colores salen de la selva",
        parrafos: [],
        lista: [
          { lead: "Negro, de jagua.", texto: "El fruto verde del árbol de jagua da un tinte que se vuelve negro azulado en horas. Es el mismo con el que se pintan la piel." },
          { lead: "Marrón o negro, de cocobolo.", texto: "La chunga se hierve con virutas de esta madera y luego se entierra en barro, donde se oscurece." },
          { lead: "Rojo, de achiote.", texto: "Las semillas rojas del fruto se secan y se muelen; la fibra se remoja en el líquido." },
        ],
      },
      {
        titulo: "Una fibra cada vez más escasa",
        parrafos: [
          "A partir de ahí, cada familia combina plantas a su manera. Muchas recetas no se comparten fuera de casa.",
          "La deforestación, los conflictos por tierra y la forma de cosechar hacen que la chunga escasee y suba de precio. Hoy muchas tejedoras la compran a recolectores que viajan horas en bote para venderla.",
        ],
      },
    ],
    enlaces: [{ texto: "Ver canastas teñidas con jagua y achiote", href: "/coleccion" }],
  },
  {
    slug: "como-se-teje-una-hosig-di",
    titulo: "Cómo se teje una Hosig Di",
    bajada: "Sin bocetos, con una aguja y miles de vueltas. Una canasta grande puede tomar hasta tres años.",
    cifra: { valor: "3 días", texto: "puede tardar una tejedora en completar una sola vuelta de una canasta grande." },
    secciones: [
      {
        titulo: "Todo empieza en la cabeza",
        parrafos: [
          "Antes de la primera puntada, la tejedora ya decidió el tamaño, la forma, los colores, cuánta fibra necesita y dónde irá cada figura. No dibuja nada. Y como la canasta es curva, cada figura tiene que ajustarse vuelta a vuelta: el mismo motivo lleva más o menos puntadas según la altura en que esté.",
        ],
      },
      {
        titulo: "Un nudo y una espiral",
        parrafos: [
          "Todo arranca con un nudo en un par de hebras de nahuala. Alrededor de ese nudo, con aguja, se cose la chunga muy apretada y se forma una espiral que crece vuelta a vuelta, cada una cosida a la anterior. Así se forma la base plana y luego las paredes. Los hilos de colores van escondidos dentro de la espiral hasta que el diseño los necesita, por eso el interior también queda limpio.",
        ],
      },
      {
        titulo: "Dos puntadas",
        parrafos: [],
        lista: [
          { lead: "Peine (o seda):", texto: "deja una superficie lisa. Es la más difícil y la que más tiempo toma." },
          { lead: "Escalera (o acanalada):", texto: "deja la superficie con relieve, en líneas." },
        ],
      },
      {
        titulo: "Concentración y silencio",
        parrafos: [
          "Las tejedoras dicen que lo más difícil es repartir bien el diseño sobre la curva. Hay que contar puntadas todo el tiempo, así que muchas prefieren tejer solas: no se puede conversar y llevar la cuenta a la vez. Tejen gran parte del día, entre las tareas de la casa y el cuidado de los hijos, y guardan la canasta en una funda de almohada para que no se ensucie.",
        ],
      },
      {
        titulo: "El tiempo de una canasta",
        parrafos: [
          "Una pieza pequeña puede estar lista en una semana. Las más grandes, hasta en tres años. Las paredes quedan tan apretadas que, si pones la canasta contra la luz, no pasa ni un rayo.",
        ],
      },
    ],
    datoCurioso:
      "En Puerto Lara, las tejedoras envuelven primero la nahuala con una tira más ancha, como una cuerda fina, y tejen sobre ella. Dicen que así la superficie queda más lisa.",
    enlaces: [{ texto: "Ver canastas con puntada de peine", href: "/coleccion" }],
  },
  {
    slug: "como-nacio-un-arte-nuevo",
    titulo: "Cómo nació un arte nuevo",
    bajada: "Las canastas finas tienen apenas unos cuarenta años. Esta es la historia de cómo una costumbre de casa se volvió arte.",
    cifra: { valor: "5 dólares", texto: "lo que a veces se pagaba por una bolsa entera de canastas al principio." },
    secciones: [
      {
        titulo: "Antes: cestos para guardar joyas",
        parrafos: [
          "Las mujeres Wounaan siempre tejieron cestos pequeños de chunga, con tapa y una correa para colgarlos de un poste de la casa. Eran sencillos, casi sin tinte ni diseño, y servían para guardar cosas pequeñas y valiosas.",
        ],
      },
      {
        titulo: "Un lingüista que vio algo más",
        parrafos: [
          "A inicios de los años setenta, el lingüista Ron Binder se fue a vivir a Aruza, cerca del río Tuira, para estudiar la lengua wounaan. Vio esos cestos y pensó que, si se refinaban, podrían dar un ingreso a las mujeres. Él y su esposa las animaron a mejorar la técnica y a vender en la antigua Zona del Canal.",
        ],
      },
      {
        titulo: "Aprender qué es el arte",
        parrafos: [
          "Al principio las canastas se vendían por tamaño, así que se hacían cada vez más grandes. Las tapas y las correas desaparecieron, y aparecieron los animales, porque eran los que más se vendían. Tomó años entender que quien compraba no buscaba un cesto útil, sino una pieza bella para su casa.",
        ],
      },
      {
        titulo: "Ferias, galerías y mercados",
        parrafos: [
          "En los ochenta y noventa, la comerciante Llori Gibson y otras mujeres organizaron ferias y luego abrieron una galería en Balboa. Pagaban bien por el buen trabajo y enseñaban qué hace excelente a una canasta. Cuando los estadounidenses dejaron la Zona del Canal, el mercado pasó a manos de los propios Wounaan y Emberá y de comerciantes como el señor Erasmo.",
        ],
      },
      {
        titulo: "Hoy",
        parrafos: [
          "El Gobierno organiza clases en las comunidades, de principiantes y de maestras, que se comparten entre ambos pueblos. Las mejores tejedoras son conocidas en cada aldea, y las canastas siguen mejorando año con año.",
        ],
      },
    ],
    enlaces: [{ texto: "Conoce nuestra historia", href: "/nosotros" }],
  },
  {
    slug: "las-mujeres-detras-de-cada-pieza",
    titulo: "Las mujeres detrás de cada pieza",
    bajada: "El tejido les dio a muchas mujeres del Darién algo que antes no tenían: su propio dinero.",
    cifra: { valor: "Desde los 7 años", texto: "empiezan algunas niñas a tejer." },
    secciones: [
      {
        titulo: "Un oficio que pasa de madre a hija",
        parrafos: [
          "Tejer es, por tradición, trabajo de mujeres. La técnica se aprende en casa, de la madre, la abuela o la tía, muchas veces empezando con cestos útiles antes de pasar a las canastas finas.",
        ],
      },
      {
        titulo: "Del marido a la tejedora",
        parrafos: [
          "Al comienzo, era el esposo quien llevaba la canasta a vender y recibía el dinero. Las galerías y los comerciantes empezaron a negociar directamente con las artesanas. Con los años, eso cambió el poder dentro de las familias: hoy las tejedoras controlan lo que ganan y en muchos hogares son el ingreso principal.",
        ],
      },
      {
        titulo: "Prestigio en la comunidad",
        parrafos: [
          "En cada aldea todos saben quiénes son las grandes tejedoras. Algunas guardan álbumes con fotos de sus mejores piezas. Ser buena tejedora da respeto y, cada vez más, una carrera.",
        ],
      },
      {
        titulo: "También hombres",
        parrafos: [
          "Porque el oficio paga, algunos hombres, que antes tallaban madera o tagua, ahora tejen. En Vista Alegre, una comunidad Wounaan, ya son unos veinte.",
        ],
      },
      {
        titulo: "Lo que significa tu compra",
        parrafos: [
          "En el Darién casi no hay empleos con salario. Comprar una canasta directo a quien la teje es ingreso para una familia que sigue viviendo en la selva, sin tener que dejarla ni dejar su cultura.",
        ],
      },
    ],
    enlaces: [{ texto: "Ver canastas por tejedora", href: "/coleccion" }],
  },
  {
    slug: "guia-del-coleccionista",
    titulo: "Guía del coleccionista",
    bajada: "Lo que mira un experto antes de elegir una canasta. Te sirve aquí y en cualquier parte.",
    cifra: { valor: "Más de 30 puntadas por pulgada", texto: "tiene una buena canasta. Las excepcionales pasan de 80." },
    secciones: [
      {
        titulo: "Cómprala porque te encanta",
        parrafos: [
          "Estas canastas no son una inversión para revender. Elige una que no puedas dejar de mirar y que vayas a disfrutar todos los días en tu casa.",
        ],
      },
      {
        titulo: "Mírala de lejos",
        parrafos: [],
        lista: [
          { texto: "¿El diseño resalta? ¿Los colores son nítidos y con buen contraste?" },
          { texto: "¿La superficie está cubierta de diseño y bien equilibrada?" },
          { texto: "¿Los colores son parejos de arriba abajo? Si una tejedora se queda sin fibra de un color, casi nunca logra igualarlo." },
        ],
      },
      {
        titulo: "Mírala de cerca",
        parrafos: [],
        lista: [
          { texto: "Las figuras deben estar bien repartidas, sin huecos grandes ni elementos apretados al final." },
          { texto: "La forma debe ser simétrica: gírala despacio y mírala desde todos los lados." },
          { texto: "La superficie debe ser lisa, sin vueltas que sobresalgan." },
          { texto: "Las puntadas, rectas, parejas y perpendiculares a la espiral, para que el diseño no se vea torcido." },
          { texto: "Ponla contra la luz: no debe pasar nada. Al tocarla, debe sentirse firme." },
        ],
      },
      {
        titulo: "Las puntadas por pulgada",
        parrafos: [
          "Una buena canasta pasa de 30 puntadas por pulgada; muchas llegan a 50 o 60, y unas pocas tejedoras alcanzan 80, 90 o hasta 100. Pero no te quedes solo con ese número: el diseño y el acabado pesan igual.",
        ],
      },
      {
        titulo: "¿Aguantan agua?",
        parrafos: [
          "Técnicamente sí, pero no lo pruebes. El agua puede dañar los tintes y debilitar la fibra al secarse. Nunca se hicieron para eso, aunque a veces se cuente lo contrario.",
        ],
      },
      {
        titulo: "Una excepción que vale la pena",
        parrafos: [
          "Las canastas de niñas que están aprendiendo, o de tejedoras mayores que ya no ven bien, a veces no son perfectas. Comprarlas anima a las maestras del futuro y ayuda a quien más lo necesita, sin caridad de por medio.",
        ],
      },
    ],
    enlaces: [{ texto: "Ver la colección", href: "/coleccion" }],
  },
  {
    slug: "como-cuidar-tu-canasta",
    titulo: "Cómo cuidar tu canasta",
    bajada: "Bien cuidada, una canasta puede durar generaciones.",
    secciones: [
      {
        titulo: "Dónde ponerla",
        parrafos: [],
        lista: [
          { texto: "Lejos de la luz directa, del sol y de lámparas: destiñen los colores." },
          { texto: "En un lugar con humedad baja y estable, para evitar hongos e insectos." },
          { texto: "Sobre una superficie que la apoye pareja. Nunca colgada del borde." },
          { texto: "Nunca en la cocina: la grasa del aire se pega y no sale sin dañarla." },
        ],
      },
      {
        titulo: "Si aparece polvillo debajo",
        parrafos: [
          "Puede ser carcoma, un escarabajo que se come la fibra. Sepárala de las demás, envuélvela en plástico y déjala una semana en el congelador. Luego quítale el polvo con una brocha suave y nueva.",
        ],
      },
      {
        titulo: "Limpieza de rutina",
        parrafos: [],
        lista: [
          { texto: "Brocha suave o aspiradora suave, a unos 10 cm de distancia." },
          { texto: "Tócala poco: la grasa de las manos se acumula." },
          { texto: "Nada de barniz, aceite ni agua. Si necesita restauración, déjasela a un profesional." },
        ],
      },
      {
        titulo: "Si tienes varias",
        parrafos: [
          "Rota las que exhibes y guarda las demás en cajas de archivo, lejos de la luz. Anota los datos de cada una: tejedora, comunidad y año. Con el tiempo, vas a agradecerlo.",
        ],
      },
    ],
    enlaces: [{ texto: "Ver la colección", href: "/coleccion" }],
  },
  {
    slug: "las-mejores-canastas-del-mundo",
    titulo: "¿Las mejores canastas del mundo?",
    bajada: "Una afirmación grande. Esto es lo que la respalda.",
    cifra: { valor: "1996", texto: "el año en que un curador de museo las describió entre las más finas que había visto." },
    secciones: [
      {
        titulo: "La opinión de un experto",
        parrafos: [
          "En 1996, el Dr. Andrew Hunter Whiteford, especialista en cestería y curador del Museo Wheelwright en Santa Fe, Nuevo México, dijo que las canastas Wounaan no solo eran creativas, sino de las técnicamente más finas que había visto. Desde entonces han mejorado mucho más.",
        ],
      },
      {
        titulo: "Frente a las grandes tradiciones del mundo",
        parrafos: [],
      },
      {
        titulo: "La conclusión",
        parrafos: [
          "Comparadas como grupo, las tejedoras Wounaan y Emberá dominan a la vez la técnica, el color y el diseño, y no dejan de exigirse más. Por eso se puede decir, con fundamento, que hacen algunas de las mejores canastas del mundo.",
        ],
      },
    ],
    tabla: {
      encabezados: ["Tradición", "Lo que la destaca", "Donde la Hosig Di va más lejos"],
      filas: [
        ["Hopi (EE. UU.)", "Colores vivos, diseños ceremoniales", "Libertad total de diseño y puntada más fina"],
        ["Navajo (EE. UU.)", "Diseños contemporáneos con raíz tradicional", "Puntadas mucho más pequeñas, más detalle"],
        ["Nantucket (EE. UU.)", "Tejido impecable", "Suma diseño de superficie y cada pieza es única"],
        ["Bambú de Asia", "Tejido delicadísimo", "Diseños complejos donde allá casi no hay"],
        ["Ikebana (Japón)", "Formas complejas", "Domina forma, color y diseño a la vez"],
        ["Botswana", "Tejido apretado, tintes naturales", "Cada elemento llevado un paso más allá"],
        ["Zulú (Sudáfrica)", "Innovación, alambre de colores", "Puntada más fina, diseño más detallado"],
      ],
    },
    enlaces: [{ texto: "Ver la colección", href: "/coleccion" }],
  },
];

// Aprobado por el señor Erasmo Rojas.
export const nosotros = {
  titulo: "Del río Tuira al Casco Antiguo",
  bajada: "Somos una galería familiar que trabaja mano a mano con tejedoras Wounaan y Emberá desde 2001.",
  secciones: [
    {
      titulo: "Cómo empezó",
      parrafos: [
        "Erasmo Rojas llegó a Panamá desde Perú en 2001, después de años como marinero. Aquí conoció las canastas del Darién y empezó a recorrer las comunidades del río Tuira para conocer a quienes las tejían. Venía de orígenes humildes y entendió pronto lo difícil que era para las tejedoras vivir de su trabajo.",
      ],
    },
    {
      titulo: "El primer viaje",
      parrafos: [
        "En su primer viaje, nadie salió de sus casas: la gente observaba con calma al recién llegado. Al final una tejedora se acercó con una canasta, después otra, y otra más. Volvió a la ciudad con dos bolsas de canastas y el comienzo de una relación que ya lleva más de dos décadas.",
      ],
    },
    {
      titulo: "Cómo trabajamos",
      parrafos: [],
      lista: [
        { lead: "Directo, sin intermediarios.", texto: "Seguimos viajando a las comunidades, y muchas tejedoras vienen a nuestra tienda a ofrecer su trabajo." },
        { lead: "Con todos los pueblos indígenas de Panamá.", texto: "Trabajamos con artesanos de todas las comunidades del país. Esta página empieza por las canastas Wounaan y Emberá." },
        { lead: "El diseño es de ellas.", texto: "No le decimos a nadie qué tejer. Cada canasta es la idea de quien la hace." },
        { lead: "Cuidamos la fibra.", texto: "Cuando hay escasez de chunga, la compramos en el Darién y se la pasamos al costo a tejedoras de la ciudad que no tienen acceso a la selva. También probamos diseños y fibras que usan menos chunga." },
      ],
    },
    {
      titulo: "Aparecemos en un libro",
      parrafos: [
        "Nuestra forma de trabajar está contada en The Best Baskets in the World, un libro sobre las canastas Hosig Di, sus tejedoras y quienes las llevan al mundo.",
      ],
    },
    {
      titulo: "Las tejedoras (próximamente)",
      parrafos: [
        "Muy pronto vamos a presentar aquí a las tejedoras con su nombre, su comunidad y su obra, siempre con su permiso.",
      ],
    },
  ],
};

export const visitanos = {
  titulo: "Ven a ver las canastas en persona",
  texto:
    "Estamos en el Casco Antiguo de la Ciudad de Panamá. En la tienda puedes ver de cerca lo fina que es cada puntada, preguntarnos por cualquier pieza y conocer las historias detrás de ellas.",
  datos: [
    { dato: "Dirección", texto: "Calle Primera, edificio 844, Casco Antiguo, Ciudad de Panamá" },
    { dato: "Horario", texto: "Todos los días, 9:00 a. m. – 7:00 p. m." },
    { dato: "WhatsApp", texto: "+507 6659-0759" },
    { dato: "Correo", texto: "panama_business@hotmail.com" },
    { dato: "Instagram", texto: "@galeriadearteindigena" },
    { dato: "Envíos", texto: "Enviamos a todo el mundo con DHL" },
    { dato: "Idiomas", texto: "Te atendemos en español e inglés" },
  ],
  // Por nombre: en el mapa incrustado, Google no reconoce "place_id:" y mostraba el mapa sin la galería.
  mapaUrl: "https://www.google.com/maps?q=Galer%C3%ADa+de+Arte+Ind%C3%ADgena,+Casco+Antiguo,+Panam%C3%A1&output=embed&hl=es",
  mapaEnlace: "https://www.google.com/maps/search/?api=1&query=Galer%C3%ADa+de+Arte+Ind%C3%ADgena&query_place_id=ChIJHxevnzSvrI8RxeLNRY8QalY",
  lejos: "¿No estás en Panamá? Escríbenos por WhatsApp o correo. Te mandamos fotos y medidas de cualquier canasta, y te la enviamos con DHL a donde estés.",
};

// Textos del idioma pedido; el español es el respaldo.
export function contenidoPara(locale: string) {
  return locale === "en"
    ? { temas: temasEn, nosotros: nosotrosEn, visitanos: visitanosEn }
    : { temas, nosotros, visitanos };
}
