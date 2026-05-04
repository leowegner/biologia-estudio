/* ============================================================
   Datos de la aplicación
   ============================================================ */

/** Fósiles: nombre + período + era + lista de imágenes (que rotan) */
const FOSSILS = [
  {
    id: "trilobites",
    name: "Trilobites",
    aliases: ["trilobite", "trilobites"],
    period: "Paleozoico",
    era: "Paleozoico",
    images: [
      "images/trilobites.png",
      "images/trilobites_1.jpg",
      "images/trilobites_2.jpg",
      "images/trilobites_3.jpg",
    ],
  },
  {
    id: "erizo",
    name: "Erizo de mar",
    aliases: ["erizo", "erizo de mar", "equinoideo"],
    period: "Cretácico",
    era: "Mesozoico",
    images: [
      "images/erizo.jpg",
      "images/erizo_1.jpg",
      "images/erizo_2.jpg",
      "images/erizo_3.jpg",
    ],
  },
  {
    id: "ammonites",
    name: "Ammonites",
    aliases: ["ammonites", "amonites", "ammonite"],
    period: "Mesozoico",
    era: "Mesozoico",
    images: [
      "images/ammonites.jpg",
      "images/ammonites_1.jpg",
      "images/ammonites_2.jpg",
      "images/ammonites_3.jpg",
    ],
  },
  {
    id: "nautilus",
    name: "Nautilus",
    aliases: ["nautilus"],
    period: "Paleoceno",
    era: "Cenozoico",
    images: [
      "images/nautilus.jpg",
      "images/nautilus_1.jpg",
      "images/nautilus_2.jpg",
      "images/nautilus_3.jpg",
    ],
  },
  {
    id: "braquiopodo",
    name: "Braquiópodo",
    aliases: ["braquiopodo", "braquiópodo", "braquiopodos"],
    period: "Cretácico",
    era: "Mesozoico",
    images: [
      "images/braquiopodo.jpg",
      "images/braquiopodo_1.jpg",
      "images/braquiopodo_2.jpg",
      "images/braquiopodo_3.jpg",
    ],
  },
  {
    id: "helecho",
    name: "Helecho",
    aliases: ["helecho", "helechos"],
    period: "Paleozoico",
    era: "Paleozoico",
    images: [
      "images/helecho.jpg",
      "images/helecho_1.jpg",
      "images/helecho_2.jpg",
      "images/helecho_3.jpg",
    ],
  },
  {
    id: "belemnites",
    name: "Belemnites",
    aliases: ["belemnites", "belemnite"],
    period: "Mesozoico",
    era: "Mesozoico",
    images: [
      "images/belemnites.jpg",
      "images/belemnites_1.jpg",
      "images/belemnites_2.jpg",
      "images/belemnites_3.jpg",
    ],
  },
  {
    id: "bivalvo",
    name: "Bivalvo",
    aliases: ["bivalvo", "bivalvos", "bivalvia"],
    period: "Jurásico",
    era: "Mesozoico",
    images: [
      "images/bivalvo.jpg",
      "images/bivalvo_1.jpg",
      "images/bivalvo_2.jpg",
      "images/bivalvo_3.jpg",
    ],
  },
  {
    id: "gasteropodo",
    name: "Gasterópodo",
    aliases: ["gasteropodo", "gasterópodo", "gasteropodos"],
    period: "Cretácico",
    era: "Mesozoico",
    images: [
      "images/gasteropodo.jpg",
      "images/gasteropodo_1.jpg",
      "images/gasteropodo_2.jpg",
      "images/gasteropodo_3.jpg",
    ],
  },
  {
    id: "rhacolepis",
    name: "Rhacolepis",
    aliases: ["rhacolepis", "racolepis", "recolepsis"],
    period: "Cretácico",
    era: "Mesozoico",
    images: [
      "images/rhacolepis.jpg",
      "images/rhacolepis_1.jpg",
      "images/rhacolepis_2.jpg",
      "images/rhacolepis_3.jpg",
    ],
  },
  {
    id: "crinoideo",
    name: "Crinoideo",
    aliases: ["crinoideo", "crinoidea", "crinoide", "crimoidea"],
    period: "Paleozoico",
    era: "Paleozoico",
    images: [
      "images/crinoideo.jpg",
      "images/crinoideo_1.jpg",
      "images/crinoideo_2.jpg",
      "images/crinoideo_3.jpg",
    ],
  },
  {
    id: "megalodon",
    name: "Carcharocles megalodon",
    aliases: ["megalodon", "megalodón", "carcharocles megalodon", "carcharodon megalodon"],
    period: "Mioceno",
    era: "Cenozoico",
    images: [
      "images/megalodon.jpg",
      "images/megalodon_1.jpg",
      "images/megalodon_2.jpg",
      "images/megalodon_3.jpg",
    ],
  },
  {
    id: "trochosmilia",
    name: "Trochosmilia",
    aliases: ["trochosmilia", "trocosmila"],
    period: "Cretácico",
    era: "Mesozoico",
    images: [
      "images/trochosmilia.jpg",
      "images/trochosmilia_1.jpg",
      "images/trochosmilia_2.jpg",
      "images/trochosmilia_3.jpg",
    ],
  },
  {
    id: "plicatula",
    name: "Plicatula",
    aliases: ["plicatula"],
    period: "Jurásico",
    era: "Mesozoico",
    images: [
      "images/plicatula.jpg",
      "images/plicatula_1.jpg",
      "images/plicatula_2.jpg",
      "images/plicatula_3.jpg",
    ],
  },
  {
    id: "peces",
    name: "Peces",
    aliases: ["peces", "pez"],
    period: "Paleoceno",
    era: "Cenozoico",
    images: [
      "images/peces.jpg",
      "images/peces_1.jpg",
      "images/peces_2.jpg",
      "images/peces_3.jpg",
    ],
  },
  {
    id: "nummulites",
    name: "Nummulites",
    aliases: ["nummulites", "numulites", "mummulites"],
    period: "Eoceno",
    era: "Cenozoico",
    images: [
      "images/nummulites.jpg",
      "images/nummulites_1.jpg",
      "images/nummulites_2.jpg",
      "images/nummulites_3.jpg",
    ],
  },
  {
    id: "terebratula",
    name: "Terebrátula",
    aliases: ["terebratula", "terebrátula"],
    period: "Jurásico",
    era: "Mesozoico",
    images: [
      "images/terebratula.jpg",
      "images/terebratula_1.jpg",
      "images/terebratula_2.jpg",
      "images/terebratula_3.jpg",
    ],
  },
  {
    id: "icnitas",
    name: "Icnitas",
    aliases: ["icnitas", "icnita", "huellas", "huella de dinosaurio"],
    period: "Mesozoico",
    era: "Mesozoico",
    images: [
      "images/icnitas.jpg",
      "images/icnitas_1.jpg",
      "images/icnitas_2.jpg",
      "images/icnitas_3.jpg",
    ],
  },
];

/** Tarjetas de conceptos puros (sin imagen) */
const CONCEPT_CARDS = [
  {
    q: "Define estrato",
    a: "Una capa de roca sedimentaria formada por la acumulación de sedimentos.",
  },
  {
    q: "¿Qué es un sedimento?",
    a: "Partículas (minerales, restos de roca u orgánicos) transportadas y depositadas por agua, viento o hielo.",
  },
  {
    q: "Define sedimentación",
    a: "Proceso por el que los sedimentos se depositan y acumulan formando capas.",
  },
  {
    q: "Define erosión",
    a: "Desgaste y arrastre de las rocas y el suelo por agentes geológicos (agua, viento, hielo).",
  },
  {
    q: "¿Qué es una intrusión magmática?",
    a: "Magma que penetra entre rocas preexistentes y se solidifica. Es posterior a las rocas que atraviesa.",
  },
  {
    q: "¿Qué dice el principio de horizontalidad?",
    a: "Los estratos se depositan formando capas horizontales. Si observamos capas horizontales, desde su depósito no han ocurrido otros sucesos.",
  },
  {
    q: "¿Qué dice el principio de superposición de estratos?",
    a: "En una secuencia de estratos, estos se ordenan cronológicamente de abajo a arriba: el inferior es más antiguo que el superior, excepto en un pliegue tumbado.",
  },
  {
    q: "¿Qué dice el principio de sucesión de fenómenos?",
    a: "Todo fenómeno geológico que afecta a un estrato es posterior a la formación del estrato al que afecta.",
  },
  {
    q: "¿Cuál es la excepción al principio de superposición?",
    a: "Un pliegue tumbado: la deformación puede invertir el orden estratigráfico, dejando los estratos más antiguos por encima de los más recientes.",
  },
  {
    q: "¿Qué es un anticlinal?",
    a: "Pliegue en forma de A (convexo hacia arriba). Las capas más antiguas quedan en el centro.",
  },
  {
    q: "¿Qué es un sinclinal?",
    a: "Pliegue en forma de U (cóncavo hacia arriba). Las capas más recientes quedan en el centro.",
  },
  {
    q: "¿Qué es una falla?",
    a: "Fractura del terreno con desplazamiento de los bloques.",
  },
  {
    q: "Define fósil",
    a: "Cualquier resto o señal de la actividad de un ser vivo del pasado conservado en las rocas.",
  },
  {
    q: "¿Qué es una icnita?",
    a: "Un fósil traza: huella o rastro dejado por un ser vivo (pisada, galería, marca de alimentación). No es el cuerpo, sino su actividad.",
  },
  {
    q: "¿Qué es un molde interno?",
    a: "Cuando el sedimento rellena el interior del organismo (p. ej. una concha) y se solidifica.",
  },
  {
    q: "¿Qué es un molde externo?",
    a: "Impresión en negativo dejada por el organismo en la roca tras desaparecer.",
  },
  {
    q: "¿Qué es un fósil en ámbar?",
    a: "Organismo atrapado en resina vegetal endurecida. Conservación excepcional.",
  },
  {
    q: "¿Qué es un fósil de cuerpo?",
    a: "Restos del propio organismo: huesos, dientes, conchas, caparazones.",
  },
  {
    q: "¿Qué es la datación relativa?",
    a: "Determina la edad de un fósil en relación al estrato donde está y los estratos superiores/inferiores.",
  },
  {
    q: "¿Qué es la datación absoluta?",
    a: "Determina la edad numérica midiendo isótopos radiactivos en la composición del fósil o roca.",
  },
  {
    q: "¿Qué es un fósil guía?",
    a: "Fósil abundante, ya extinto, que vivió poco tiempo y de edad conocida. Sirve para datar el estrato donde aparece.",
  },
  {
    q: "¿Qué es el periodo de semidesintegración?",
    a: "Tiempo que tarda la mitad de los isótopos radiactivos en transformarse en otros isótopos.",
  },
  {
    q: "¿Cuándo empieza a medirse la edad de un fósil con datación absoluta?",
    a: "Desde el momento de la muerte del organismo.",
  },
  {
    q: "¿Cuándo empieza a medirse la edad de una roca magmática?",
    a: "Desde el momento de su solidificación.",
  },
  {
    q: "¿Con qué tipo de procedimiento sabemos las fechas absolutas?",
    a: "Datación radiométrica: midiendo la desintegración de isótopos radiactivos.",
  },
];

/** Tarjetas de eras (años) */
const ERA_CARDS = [
  { q: "¿Cuándo empezó el Paleozoico?", a: "Hace 541 millones de años" },
  { q: "¿Cuándo terminó el Paleozoico?", a: "Hace 252 millones de años" },
  { q: "¿Cuándo empezó el Mesozoico?", a: "Hace 252 millones de años" },
  { q: "¿Cuándo terminó el Mesozoico?", a: "Hace 66 millones de años" },
  { q: "¿Cuándo empezó el Cenozoico?", a: "Hace 66 millones de años" },
  { q: "¿Cuándo termina el Cenozoico?", a: "Continúa hasta la actualidad" },
  { q: "Ordena las tres eras de más antigua a más reciente", a: "Paleozoico → Mesozoico → Cenozoico" },
];

/** Mapa para validar respuestas: período -> era a la que pertenece */
const PERIOD_TO_ERA = {
  // Paleozoico
  cambrico: "Paleozoico",
  ordovicico: "Paleozoico",
  silurico: "Paleozoico",
  devonico: "Paleozoico",
  carbonifero: "Paleozoico",
  permico: "Paleozoico",
  paleozoico: "Paleozoico",
  // Mesozoico
  triasico: "Mesozoico",
  jurasico: "Mesozoico",
  cretacico: "Mesozoico",
  mesozoico: "Mesozoico",
  // Cenozoico
  paleoceno: "Cenozoico",
  eoceno: "Cenozoico",
  oligoceno: "Cenozoico",
  mioceno: "Cenozoico",
  plioceno: "Cenozoico",
  pleistoceno: "Cenozoico",
  holoceno: "Cenozoico",
  paleogeno: "Cenozoico",
  neogeno: "Cenozoico",
  cuaternario: "Cenozoico",
  cenozoico: "Cenozoico",
};
