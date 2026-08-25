/**
 * Categorías del catálogo. Cada una es una página indexable con contenido
 * propio: intro distinta, descripción distinta. Nada de plantilla rellenada
 * con el nombre cambiado — eso es lo que Google trata como página puerta.
 *
 * KMD Motors vende para CARRO Y MOTO. Las nueve categorías sirven a los dos
 * vehículos, así que cada intro nombra ambos en vez de duplicar el árbol:
 * dos ramas separadas partirían el enlazado interno y dejarían la mitad de
 * las páginas con tres referencias cada una.
 *
 * `titleSubject` y `h1` NUNCA son el mismo texto:
 *   - el <title> compite en el SERP contra otros nueve resultados y por eso
 *     lleva los términos de búsqueda completos;
 *   - el <h1> recibe a quien ya hizo clic y puede ser más humano.
 * Duplicarlos desperdicia la única variación semántica gratis que hay.
 */

export type Category = {
  slug: string;
  /** Nombre corto para navegación y migas */
  name: string;
  /** Sujeto del <title>. Se le concatena " | KMD Motors". */
  titleSubject: string;
  /** Encabezado de la página. Distinto del <title>. */
  h1: string;
  /** Meta description propia, ≤155. Escrita para el clic. */
  metaDescription: string;
  /** Intención de búsqueda que atiende la página */
  intent: "comercial" | "transaccional";
  /** Frase de una línea para las tarjetas del home */
  teaser: string;
  /** Dos párrafos reales. Se muestran arriba del grid. */
  intro: string[];
};

export const categories: Category[] = [
  {
    slug: "motor",
    name: "Motor",
    titleSubject: "Repuestos de motor para carro y moto",
    h1: "Todo para el motor de tu vehículo",
    metaDescription:
      "Kits de pistón, empacaduras, bombas de agua y de aceite para carro y moto. Consulta medida y disponibilidad por WhatsApp.",
    intent: "comercial",
    teaser: "Pistones, empacaduras, bombas y correas.",
    intro: [
      "Trabajamos la parte interna del motor en las dos líneas: kits de pistón con anillos y pasador, juegos de empacadura completos, válvulas, bombas de aceite y bombas de agua.",
      "Antes de pedir, ten a mano marca, modelo y año. En moto hace falta además la cilindrada, y en carro el tipo de motor: entre un mismo modelo hay cambios de medida según el lote.",
    ],
  },
  {
    slug: "frenos",
    name: "Frenos",
    titleSubject: "Frenos y pastillas para carro y moto",
    h1: "Frenos que responden cuando hacen falta",
    metaDescription:
      "Pastillas, discos, bombas y bandas de freno para carro y moto. Te decimos cuál equivale al que traías antes de que compres.",
    intent: "comercial",
    teaser: "Pastillas, discos, bombas y bandas.",
    intro: [
      "Pastillas orgánicas y semimetálicas, discos delanteros y traseros, bombas de freno, mangueras y kits de reparación. También bandas para los modelos que aún trabajan con freno de tambor atrás.",
      "El freno es lo único del vehículo donde no conviene la pieza más barata. Si nos dices con qué venías trabajando y qué tal te fue, te sugerimos el equivalente o el escalón de arriba.",
    ],
  },
  {
    slug: "transmision",
    name: "Transmisión",
    titleSubject: "Embragues, arrastre y transmisión",
    h1: "Transmisión: del embrague al arrastre",
    metaDescription:
      "Kits de embrague para carro, kits de arrastre y cadenas para moto, piñones, coronas y discos de clutch. Se instalan por juego completo.",
    intent: "comercial",
    teaser: "Embragues, kits de arrastre y cadenas.",
    intro: [
      "En carro: kits de embrague completos con plato, disco y collarín. En moto: kits de arrastre (piñón, corona y cadena), cadenas reforzadas y discos de clutch.",
      "En las dos líneas el juego se cambia completo. Montar una pieza nueva contra una gastada te dura la mitad, y termina saliendo más caro que haber hecho el juego de una vez.",
    ],
  },
  {
    slug: "suspension",
    name: "Suspensión",
    titleSubject: "Suspensión para carro y moto",
    h1: "Amortiguadores, barras y bujes",
    metaDescription:
      "Amortiguadores por par, barras delanteras, rótulas, terminales y bujes. Te ayudamos a elegir según el peso que carga el vehículo.",
    intent: "comercial",
    teaser: "Amortiguadores, barras, rótulas y bujes.",
    intro: [
      "Amortiguadores delanteros y traseros por par, barras y botellas de moto, rótulas, terminales de dirección, retenes, guardapolvos y bujes.",
      "Si rebota, se hunde al frenar o marca aceite, dinos qué síntoma tiene y qué peso carga normalmente. La suspensión correcta depende de eso, no solo del modelo.",
    ],
  },
  {
    slug: "electrico",
    name: "Eléctrico",
    titleSubject: "Sistema eléctrico y encendido",
    h1: "Baterías, bujías y bobinas",
    metaDescription:
      "Baterías de carro y moto, bujías, bobinas, CDI, reguladores y alternadores. Antes de venderte la pieza te ayudamos a descartar la falla.",
    intent: "comercial",
    teaser: "Baterías, bujías, bobinas y reguladores.",
    intro: [
      "Baterías para carro y moto, bujías, cables de alta, bobinas de encendido, CDI, reguladores de voltaje, estatores, arranques y switches.",
      "Las fallas eléctricas se parecen mucho entre sí: el vehículo que no arranca puede ser batería, alternador o arranque. Cuéntanos qué probaste y te ayudamos a descartar antes de que compres la pieza equivocada.",
    ],
  },
  {
    slug: "carroceria",
    name: "Carrocería",
    titleSubject: "Carrocería, carenajes y espejos",
    h1: "Carenajes, guardafangos y espejos",
    metaDescription:
      "Carenajes y guardafangos de moto, espejos laterales, parachoques y tapas de carro. En negro para pintar y en colores de fábrica.",
    intent: "comercial",
    teaser: "Carenajes, guardafangos, espejos y tapas.",
    intro: [
      "Piezas plásticas en ABS: carenajes, colas y guardafangos de moto, más espejos laterales, molduras y tapas de carro. En color de fábrica y en negro para pintar.",
      "En carrocería el color es lo que más falla al pedir a distancia. Mándanos una foto del vehículo por WhatsApp y te decimos si tenemos el tono o si conviene la pieza cruda.",
    ],
  },
  {
    slug: "cauchos",
    name: "Cauchos",
    titleSubject: "Cauchos y rines para carro y moto",
    h1: "Cauchos en las medidas más pedidas",
    metaDescription:
      "Cauchos de carro y de moto en las medidas de mayor rotación, más tripas y rines. Dinos la medida del flanco y te confirmamos existencia.",
    intent: "comercial",
    teaser: "Cauchos de carro y moto, tripas y rines.",
    intro: [
      "Cauchos de turismo y de camioneta, cauchos de moto de calle y mixtos, tripas, protectores y rines de rayo y de aleación.",
      "Revisa la medida en el flanco del que tienes montado antes de escribirnos. Es la forma más rápida de que te confirmemos existencia sin equivocarnos de referencia.",
    ],
  },
  {
    slug: "lubricantes",
    name: "Lubricantes",
    titleSubject: "Aceites y filtros para carro y moto",
    h1: "Aceites, filtros y lubricación",
    metaDescription:
      "Aceite mineral, semisintético y sintético para carro y moto, más filtros de aceite y de aire. Precio por caja para talleres y flotas.",
    intent: "transaccional",
    teaser: "Aceite de motor, filtros y grasas.",
    intro: [
      "Aceite mineral, semisintético y sintético en las viscosidades de uso corriente, con las formulaciones que corresponden a cada línea, más filtros de aceite y de aire, grasa de rodamiento y lubricante de cadena.",
      "Es lo que más se repite: quien compra aceite vuelve cada dos o tres meses. Si trabajas taller, flota o delivery, pregúntanos por la caja completa.",
    ],
  },
  {
    slug: "accesorios",
    name: "Accesorios",
    titleSubject: "Accesorios para carro y moto",
    h1: "Equipo y accesorios para el día a día",
    metaDescription:
      "Cascos, espejos, cornetas, cajas de delivery, limpiaparabrisas y forros. Lo que más rota entre quienes usan el vehículo a diario.",
    intent: "comercial",
    teaser: "Cascos, espejos, cornetas y limpiaparabrisas.",
    intro: [
      "Cascos abatibles e integrales, espejos, cornetas, luces auxiliares, cajas de delivery, candados de disco, limpiaparabrisas y forros.",
      "Es la categoría que más rota entre quienes trabajan el vehículo todo el día. Lo que se repone seguido lo mantenemos en piso; lo demás llega por encargo en pocos días.",
    ],
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
