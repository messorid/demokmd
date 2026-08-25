/**
 * Categorías del catálogo. Cada una es una página indexable con contenido
 * propio: intro distinta, descripción distinta. Nada de plantilla rellenada
 * con el nombre cambiado — eso es lo que Google trata como página puerta.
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
    titleSubject: "Repuestos de motor para moto",
    h1: "Todo para el motor de tu moto",
    metaDescription:
      "Kits de pistón, empacaduras, válvulas y bombas de aceite para Bera, Yamaha, Suzuki y Empire. Consulta medida y disponibilidad por WhatsApp.",
    intent: "comercial",
    teaser: "Pistones, empacaduras, válvulas y bombas de aceite.",
    intro: [
      "Trabajamos la parte interna del motor: kits de pistón con anillos y pasador, juegos de empacadura completos, válvulas, resortes y bombas de aceite. La mayoría en medida estándar y en primera reparación.",
      "Antes de pedir, ten a mano la cilindrada y el año de la moto. Con esos dos datos te confirmamos si la pieza entra sin adaptación, porque entre un mismo modelo hay cambios de medida según el lote.",
    ],
  },
  {
    slug: "frenos",
    name: "Frenos",
    titleSubject: "Frenos y pastillas para moto",
    h1: "Frenos que responden cuando hacen falta",
    metaDescription:
      "Pastillas, discos, bombas, bandas y kits de reparación de freno. Te decimos cuál equivale al que traías antes de que compres.",
    intent: "comercial",
    teaser: "Pastillas, discos, bombas, gomas y bandas.",
    intro: [
      "Pastillas orgánicas y semimetálicas, discos delanteros y traseros, bombas de freno, mangueras y kits de reparación. También bandas para los modelos que aún trabajan con freno de tambor atrás.",
      "El freno es lo único de la moto donde no conviene la pieza más barata. Si nos dices con qué venías trabajando y qué tal te fue, te sugerimos el equivalente o el escalón de arriba.",
    ],
  },
  {
    slug: "transmision",
    name: "Transmisión",
    titleSubject: "Kits de arrastre, cadenas y embrague",
    h1: "Transmisión: del piñón al clutch",
    metaDescription:
      "Kits de arrastre completos, cadenas reforzadas, piñones, coronas y discos de embrague. Cortamos la cadena a la medida de tu moto.",
    intent: "comercial",
    teaser: "Kits de arrastre, cadenas, piñones y embragues.",
    intro: [
      "Kits de arrastre completos (piñón, corona y cadena), cadenas sueltas reforzadas, discos de embrague, resortes y campanas de clutch.",
      "El kit se cambia completo. Montar una cadena nueva sobre una corona gastada te dura la mitad, y termina saliendo más caro que haber hecho el juego de una vez.",
    ],
  },
  {
    slug: "suspension",
    name: "Suspensión",
    titleSubject: "Suspensión delantera y trasera para moto",
    h1: "Amortiguadores, barras y retenes",
    metaDescription:
      "Amortiguadores por par, barras delanteras, retenes y bujes. Te ayudamos a elegir según el peso que carga la moto, no solo por el modelo.",
    intent: "comercial",
    teaser: "Amortiguadores, barras, retenes y bujes.",
    intro: [
      "Amortiguadores traseros por par, barras y botellas delanteras, retenes, guardapolvos, resortes y bujes de motor de balancín.",
      "Si la moto rebota, se hunde al frenar o marca aceite en las barras, dinos qué síntoma tiene y qué peso carga normalmente. La suspensión correcta depende de eso, no solo del modelo.",
    ],
  },
  {
    slug: "electrico",
    name: "Eléctrico",
    titleSubject: "Sistema eléctrico y encendido de moto",
    h1: "Baterías, bobinas y reguladores",
    metaDescription:
      "Baterías de gel, bobinas, CDI, reguladores de voltaje y estatores. Antes de venderte la pieza te ayudamos a descartar la falla.",
    intent: "comercial",
    teaser: "Baterías, bobinas, reguladores, CDI y estatores.",
    intro: [
      "Baterías de gel y convencionales, bobinas de encendido, CDI, reguladores de voltaje, estatores, arranques, switches y ramales.",
      "Las fallas eléctricas se parecen mucho entre sí: la moto que no arranca puede ser batería, regulador o estator. Cuéntanos qué probaste y te ayudamos a descartar antes de que compres la pieza equivocada.",
    ],
  },
  {
    slug: "carroceria",
    name: "Carrocería",
    titleSubject: "Carrocería y carenajes para moto",
    h1: "Carenajes, guardafangos y tapas",
    metaDescription:
      "Piezas plásticas en ABS: carenajes, colas, guardafangos y tapas, en negro para pintar y en colores de fábrica según existencia.",
    intent: "comercial",
    teaser: "Carenajes, guardafangos, tanques y asientos.",
    intro: [
      "Carenajes laterales, colas, guardafangos, tapas, protectores de tanque y asientos. Piezas plásticas en color de fábrica y en negro para pintar.",
      "En carrocería el color es lo que más falla al pedir a distancia. Mándanos una foto de la moto por WhatsApp y te decimos si tenemos el tono o si conviene la pieza cruda.",
    ],
  },
  {
    slug: "cauchos",
    name: "Cauchos",
    titleSubject: "Cauchos y rines para moto",
    h1: "Cauchos en las medidas más pedidas",
    metaDescription:
      "Cauchos de calle y mixtos, tripas, protectores y rines de rayo y aleación. Dinos la medida del flanco y te confirmamos existencia.",
    intent: "comercial",
    teaser: "Cauchos delanteros y traseros, tripas y rines.",
    intro: [
      "Cauchos de calle y mixtos en las medidas más pedidas del mercado nacional, tripas, protectores y rines de rayo y de aleación.",
      "Revisa la medida en el flanco del caucho que tienes montado antes de escribirnos. Es la forma más rápida de que te confirmemos existencia sin equivocarnos de referencia.",
    ],
  },
  {
    slug: "lubricantes",
    name: "Lubricantes",
    titleSubject: "Aceite y filtros para moto",
    h1: "Aceites, filtros y lubricación",
    metaDescription:
      "Aceite mineral, semisintético y sintético apto para clutch húmedo, más filtros y grasas. Precio por caja para talleres y delivery.",
    intent: "transaccional",
    teaser: "Aceite de motor, filtros, grasas y aditivos.",
    intro: [
      "Aceite mineral, semisintético y sintético en las viscosidades de uso corriente, filtros de aceite y de aire, grasa de rodamiento y lubricante de cadena.",
      "Es lo que más se repite: quien compra aceite vuelve cada dos o tres meses. Si trabajas taller o haces delivery, pregúntanos por la caja completa.",
    ],
  },
  {
    slug: "accesorios",
    name: "Accesorios",
    titleSubject: "Accesorios y cascos para moto",
    h1: "Equipo y accesorios para motorizado",
    metaDescription:
      "Cascos abatibles e integrales, espejos, cornetas, cajas de delivery y candados. Lo que más rota entre quienes trabajan la moto a diario.",
    intent: "comercial",
    teaser: "Cascos, espejos, cornetas, cajas y candados.",
    intro: [
      "Cascos abatibles e integrales, espejos, cornetas, luces auxiliares, cajas de delivery, candados de disco y forros.",
      "Es la categoría que más rota entre quienes trabajan la moto todo el día. Lo que se repone seguido lo mantenemos en piso; lo demás llega por encargo en pocos días.",
    ],
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));
