import { categoryBySlug } from "./categories";

/**
 * Catálogo en TypeScript tipado. Sin CMS.
 *
 * Los errores de contenido (slug duplicado, slug muy largo, categoría
 * inexistente) revientan el build, no la producción. Ver validate() abajo.
 *
 * DATOS DE DEMOSTRACIÓN. Nombres, referencias y compatibilidades son
 * plausibles pero NO verificados con el cliente.
 * PENDIENTE CLIENTE: sustituir por el inventario real (~700 ítems).
 */

export type Product = {
  /** Path final: /repuesto/{slug}. Máximo 30 caracteres. */
  slug: string;
  /** Referencia interna. Es lo que el vendedor busca en su sistema. */
  sku: string;
  name: string;
  categorySlug: string;
  /** Marca del repuesto, no de la moto */
  brand: string;
  /** Modelos de moto en los que entra */
  fits: string[];
  /** Una línea. Se usa en la tarjeta y en la meta description. */
  summary: string;
  /** Párrafos de la ficha. Uno o dos, no relleno. */
  description: string[];
  specs: { label: string; value: string }[];
  /**
   * Ruta en /public o null. La mayoría del inventario real llega sin foto:
   * el diseño tiene que verse bien sin ella, no "arreglarse después".
   */
  image: string | null;
  /** Aparece en el home */
  featured?: boolean;
  /** Nunca precio: el precio se cotiza por WhatsApp. */
  stock: "Disponible" | "Por encargo";
};

export const products: Product[] = [
  // ---------------------------------------------------------------- motor
  {
    slug: "kit-piston-bera-br",
    sku: "KMD-MOT-1042",
    name: "Kit de pistón 62 mm Bera BR-150",
    categorySlug: "motor",
    brand: "Vesrah",
    fits: ["Bera BR-150", "Bera Socialista 150", "Skygo SG150"],
    summary: "Pistón, anillos, pasador y seguros en medida estándar.",
    description: [
      "Kit completo para rectificación de motor 150: pistón de 62 mm, juego de anillos, pasador y seguros. Medida estándar; también manejamos primera y segunda reparación.",
      "Si vas a subir de medida, confirma primero con tu mecánico hasta dónde aguanta el cilindro. Te apartamos la medida correcta mientras lo revisas.",
    ],
    specs: [
      { label: "Diámetro", value: "62 mm" },
      { label: "Medida", value: "Estándar" },
      { label: "Incluye", value: "Pistón, anillos, pasador, seguros" },
    ],
    image: "/productos/kit-piston-bera-br.svg",
    featured: true,
    stock: "Disponible",
  },
  {
    slug: "empacadura-cilindro-ybr",
    sku: "KMD-MOT-1088",
    name: "Juego de empacaduras de cilindro Yamaha YBR 125",
    categorySlug: "motor",
    brand: "Genérico",
    fits: ["Yamaha YBR 125", "Yamaha YBR 125 ED"],
    summary: "Juego completo de empacaduras para desarme de motor.",
    description: [
      "Juego completo para desarme de motor YBR 125: empacadura de cilindro, de culata, de tapas laterales y sellos. Material de papel prensado con recubrimiento.",
      "Se cambia siempre el juego entero. Reutilizar una empacadura vieja porque todavía se ve sana es la causa más común de fuga después de un reajuste.",
    ],
    specs: [
      { label: "Cilindrada", value: "125 cc" },
      { label: "Piezas", value: "Juego completo de motor" },
    ],
    image: null,
    stock: "Disponible",
  },
  {
    slug: "bomba-aceite-gn",
    sku: "KMD-MOT-1131",
    name: "Bomba de aceite Suzuki GN 125",
    categorySlug: "motor",
    brand: "Genérico",
    fits: ["Suzuki GN 125", "Empire Keeway Speed 150"],
    summary: "Bomba de aceite de repuesto con engranaje y eje.",
    description: [
      "Bomba de aceite de reemplazo directo para GN 125 y compatibles. Viene con engranaje de mando y eje montados.",
      "Si el motor calienta o marcó presión baja, esta pieza se revisa junto con el filtro y la malla del cárter. Pregúntanos qué más conviene cambiar en el mismo desarme.",
    ],
    specs: [
      { label: "Montaje", value: "Reemplazo directo" },
      { label: "Incluye", value: "Engranaje y eje" },
    ],
    image: "/productos/bomba-aceite-gn.svg",
    stock: "Disponible",
  },

  // --------------------------------------------------------------- frenos
  {
    slug: "pastillas-freno-owen",
    sku: "KMD-FRE-2015",
    name: "Pastillas de freno delanteras Empire Owen 150",
    categorySlug: "frenos",
    brand: "Brakko",
    fits: ["Empire Keeway Owen 150", "Empire Keeway Horse 150"],
    summary: "Juego de pastillas semimetálicas para disco delantero.",
    description: [
      "Juego de dos pastillas semimetálicas para la mordaza delantera de la Owen 150. Buen agarre en frío y desgaste parejo.",
      "Cámbialas antes de que el material llegue a la lámina. Una pastilla pasada de punto raya el disco y ahí el gasto se multiplica.",
    ],
    specs: [
      { label: "Posición", value: "Delantera" },
      { label: "Material", value: "Semimetálico" },
      { label: "Presentación", value: "Juego de 2" },
    ],
    image: "/productos/pastillas-freno-owen.svg",
    featured: true,
    stock: "Disponible",
  },
  {
    slug: "disco-freno-delantero-ybr",
    sku: "KMD-FRE-2044",
    name: "Disco de freno delantero Yamaha YBR 125",
    categorySlug: "frenos",
    brand: "Genérico",
    fits: ["Yamaha YBR 125"],
    summary: "Disco de acero inoxidable en la medida original.",
    description: [
      "Disco de freno delantero en acero inoxidable con perforaciones de disipación, en la medida original de la YBR 125.",
      "Revisa el espesor del disco que tienes puesto antes de cambiar solo las pastillas: por debajo del mínimo de fábrica, el disco también se reemplaza.",
    ],
    specs: [
      { label: "Posición", value: "Delantera" },
      { label: "Material", value: "Acero inoxidable" },
    ],
    image: null,
    stock: "Por encargo",
  },
  {
    slug: "bomba-freno-trasera-bera",
    sku: "KMD-FRE-2073",
    name: "Bomba de freno trasera Bera BR-150",
    categorySlug: "frenos",
    brand: "Genérico",
    fits: ["Bera BR-150", "Bera Socialista 150"],
    summary: "Bomba trasera completa con depósito y manguera.",
    description: [
      "Bomba de freno trasera completa: cuerpo, pistón, depósito y manguera de conexión. Reemplazo directo, sin adaptación.",
      "Si el pedal se va al fondo o el líquido baja sin fuga visible en la mordaza, casi siempre es el retén de la bomba. Consúltanos: a veces basta el kit de reparación.",
    ],
    specs: [
      { label: "Posición", value: "Trasera" },
      { label: "Incluye", value: "Depósito y manguera" },
    ],
    image: "/productos/bomba-freno-trasera-bera.svg",
    stock: "Disponible",
  },

  // ---------------------------------------------------------- transmisión
  {
    slug: "kit-arrastre-gn",
    sku: "KMD-TRA-3021",
    name: "Kit de arrastre Suzuki GN 125",
    categorySlug: "transmision",
    brand: "DID",
    fits: ["Suzuki GN 125", "Suzuki EN 125"],
    summary: "Piñón, corona y cadena en juego completo.",
    description: [
      "Kit de arrastre completo: piñón de ataque, corona y cadena con el paso original de la GN 125. Acero tratado, sin remache especial.",
      "Se instala el juego completo. Combinar cadena nueva con corona usada acorta la vida útil de las tres piezas.",
    ],
    specs: [
      { label: "Incluye", value: "Piñón, corona y cadena" },
      { label: "Paso", value: "428" },
    ],
    image: "/productos/kit-arrastre-gn.svg",
    featured: true,
    stock: "Disponible",
  },
  {
    slug: "cadena-arrastre-reforzada",
    sku: "KMD-TRA-3055",
    name: "Cadena de arrastre reforzada 428H",
    categorySlug: "transmision",
    brand: "DID",
    fits: ["Bera BR-150", "Empire Horse 150", "Yamaha YBR 125", "Suzuki GN 125"],
    summary: "Cadena reforzada de 118 eslabones, con candado.",
    description: [
      "Cadena reforzada paso 428H, 118 eslabones, con candado de presión incluido. Pensada para moto que carga peso o trabaja delivery todo el día.",
      "Se puede cortar a la medida que necesites. Dinos el modelo y cuántos eslabones lleva, y te la entregamos lista.",
    ],
    specs: [
      { label: "Paso", value: "428H reforzada" },
      { label: "Eslabones", value: "118" },
      { label: "Incluye", value: "Candado de presión" },
    ],
    image: null,
    stock: "Disponible",
  },
  {
    slug: "discos-embrague-horse",
    sku: "KMD-TRA-3090",
    name: "Juego de discos de embrague Empire Horse 150",
    categorySlug: "transmision",
    brand: "Genérico",
    fits: ["Empire Keeway Horse 150", "Empire Keeway Owen 150"],
    summary: "Discos de fricción y separadores para clutch de 150.",
    description: [
      "Juego de discos de fricción con sus separadores para el embrague de la Horse 150. Material de fricción de repuesto original.",
      "Si el clutch patina en tercera o cuarta cuando aceleras fuerte, empieza por aquí antes de tocar los resortes.",
    ],
    specs: [
      { label: "Presentación", value: "Juego completo" },
      { label: "Aplicación", value: "Motor 150 cc" },
    ],
    image: "/productos/discos-embrague-horse.svg",
    stock: "Disponible",
  },

  // ----------------------------------------------------------- suspensión
  {
    slug: "amortiguadores-owen",
    sku: "KMD-SUS-4012",
    name: "Amortiguadores traseros Empire Owen 150",
    categorySlug: "suspension",
    brand: "YSS",
    fits: ["Empire Keeway Owen 150", "Empire Keeway Horse 150"],
    summary: "Par de amortiguadores con precarga regulable.",
    description: [
      "Par de amortiguadores traseros con resorte externo y precarga regulable en cinco posiciones. Cuerpo cromado y ojales con buje de goma.",
      "Si cargas parrillero o caja de delivery, súbelos un punto de precarga. Es la diferencia entre que la moto trabaje o que toque el guardafango en cada hueco.",
    ],
    specs: [
      { label: "Presentación", value: "Par" },
      { label: "Precarga", value: "5 posiciones" },
      { label: "Longitud", value: "340 mm" },
    ],
    image: "/productos/amortiguadores-owen.svg",
    featured: true,
    stock: "Disponible",
  },
  {
    slug: "barras-suspension-bera",
    sku: "KMD-SUS-4046",
    name: "Barras de suspensión delantera Bera BR-150",
    categorySlug: "suspension",
    brand: "Genérico",
    fits: ["Bera BR-150"],
    summary: "Par de barras cromadas con retenes nuevos.",
    description: [
      "Par de barras de suspensión delantera cromadas, en la medida original de la BR-150. Se entregan con retenes y guardapolvos nuevos.",
      "Si las barras están picadas, el retén nuevo te va a durar semanas. Cuando hay óxido en la zona de trabajo, se cambia la barra.",
    ],
    specs: [
      { label: "Presentación", value: "Par" },
      { label: "Incluye", value: "Retenes y guardapolvos" },
    ],
    image: null,
    stock: "Por encargo",
  },

  // ------------------------------------------------------------ eléctrico
  {
    slug: "bobina-encendido-ybr",
    sku: "KMD-ELE-5008",
    name: "Bobina de encendido Yamaha YBR 125",
    categorySlug: "electrico",
    brand: "Genérico",
    fits: ["Yamaha YBR 125", "Yamaha XTZ 125"],
    summary: "Bobina con cable y capuchón de bujía incluidos.",
    description: [
      "Bobina de alta con cable y capuchón de bujía montados. Conector original, no requiere empalme.",
      "La bobina que falla en caliente es un clásico: la moto arranca bien y se apaga a los veinte minutos. Si te pasa eso, es la primera pieza a descartar.",
    ],
    specs: [
      { label: "Incluye", value: "Cable y capuchón" },
      { label: "Conector", value: "Original" },
    ],
    image: "/productos/bobina-encendido-ybr.svg",
    stock: "Disponible",
  },
  {
    slug: "regulador-voltaje-gn",
    sku: "KMD-ELE-5033",
    name: "Regulador de voltaje Suzuki GN 125",
    categorySlug: "electrico",
    brand: "Genérico",
    fits: ["Suzuki GN 125", "Suzuki EN 125"],
    summary: "Regulador rectificador de cinco pines con disipador.",
    description: [
      "Regulador rectificador de cinco pines con cuerpo de aluminio disipador. Conector original de la GN 125.",
      "Si te quema bombillos seguido o la batería hierve, el regulador está pasando corriente de más. Cámbialo antes de comprar otra batería.",
    ],
    specs: [
      { label: "Pines", value: "5" },
      { label: "Cuerpo", value: "Aluminio disipador" },
    ],
    image: null,
    stock: "Disponible",
  },
  {
    slug: "bateria-gel-moto",
    sku: "KMD-ELE-5070",
    name: "Batería de gel 12 V 7 Ah para moto",
    categorySlug: "electrico",
    brand: "Yuasa",
    fits: ["Bera BR-150", "Empire Horse 150", "Yamaha YBR 125", "Suzuki GN 125"],
    summary: "Batería sellada de gel, sin mantenimiento.",
    description: [
      "Batería de gel 12 V 7 Ah, sellada y sin mantenimiento. Se entrega cargada y lista para montar.",
      "Es la medida que cubre la mayor parte del parque nacional de 125 y 150. Mándanos foto del espacio de la batería si tienes dudas del calce.",
    ],
    specs: [
      { label: "Voltaje", value: "12 V" },
      { label: "Capacidad", value: "7 Ah" },
      { label: "Tipo", value: "Gel sellada" },
    ],
    image: "/productos/bateria-gel-moto.svg",
    featured: true,
    stock: "Disponible",
  },

  // ----------------------------------------------------------- carrocería
  {
    slug: "carenaje-lateral-owen",
    sku: "KMD-CAR-6019",
    name: "Carenaje lateral Empire Owen 150",
    categorySlug: "carroceria",
    brand: "Genérico",
    fits: ["Empire Keeway Owen 150"],
    summary: "Par de tapas laterales en ABS, negro para pintar.",
    description: [
      "Par de tapas laterales en ABS con los puntos de anclaje originales. Se entregan en negro crudo, listas para pintar al color de tu moto.",
      "También manejamos colores de fábrica según disponibilidad. Escríbenos con una foto de la moto y te decimos qué hay.",
    ],
    specs: [
      { label: "Material", value: "ABS" },
      { label: "Acabado", value: "Negro crudo" },
      { label: "Presentación", value: "Par" },
    ],
    image: null,
    stock: "Por encargo",
  },
  {
    slug: "guardafango-bera",
    sku: "KMD-CAR-6052",
    name: "Guardafango delantero Bera BR-150",
    categorySlug: "carroceria",
    brand: "Genérico",
    fits: ["Bera BR-150", "Bera Socialista 150"],
    summary: "Guardafango en ABS con tornillería incluida.",
    description: [
      "Guardafango delantero en ABS, corte original de la BR-150, con la tornillería de montaje incluida.",
      "Disponible en negro y en los colores de fábrica que tengamos en piso. Consulta el tono antes de encargarlo.",
    ],
    specs: [
      { label: "Material", value: "ABS" },
      { label: "Incluye", value: "Tornillería" },
    ],
    image: "/productos/guardafango-bera.svg",
    stock: "Disponible",
  },

  // -------------------------------------------------------------- cauchos
  {
    slug: "caucho-trasero-mixto",
    sku: "KMD-CAU-7011",
    name: "Caucho trasero 90/90-17 uso mixto",
    categorySlug: "cauchos",
    brand: "Kenda",
    fits: ["Bera BR-150", "Empire Horse 150", "Yamaha YBR 125", "Suzuki GN 125"],
    summary: "Labrado mixto para calle y trocha ligera.",
    description: [
      "Caucho trasero 90/90-17 con labrado mixto: agarra en asfalto mojado y se defiende en tierra compactada. Con cámara.",
      "Es la medida más pedida del mercado nacional. Verifica el flanco del que tienes montado antes de encargar.",
    ],
    specs: [
      { label: "Medida", value: "90/90-17" },
      { label: "Posición", value: "Trasera" },
      { label: "Labrado", value: "Mixto" },
    ],
    image: "/productos/caucho-trasero-mixto.svg",
    stock: "Disponible",
  },

  // ---------------------------------------------------------- lubricantes
  {
    slug: "aceite-semisintetico",
    sku: "KMD-LUB-8004",
    name: "Aceite semisintético 20W-50 para moto 4T",
    categorySlug: "lubricantes",
    brand: "Motul",
    fits: ["Motores 4 tiempos de 100 a 250 cc"],
    summary: "Litro de 20W-50 apto para embrague húmedo.",
    description: [
      "Aceite semisintético 20W-50 formulado para motor de cuatro tiempos con embrague húmedo. No lleva aditivos de fricción que hagan patinar el clutch.",
      "Si trabajas taller o haces delivery, pregúntanos por la caja de doce. El precio por litro baja bastante.",
    ],
    specs: [
      { label: "Viscosidad", value: "20W-50" },
      { label: "Tipo", value: "Semisintético" },
      { label: "Presentación", value: "1 litro" },
    ],
    image: "/productos/aceite-semisintetico.svg",
    featured: true,
    stock: "Disponible",
  },
  {
    slug: "filtro-aceite-universal",
    sku: "KMD-LUB-8038",
    name: "Filtro de aceite para motor 125 y 150",
    categorySlug: "lubricantes",
    brand: "Genérico",
    fits: ["Yamaha YBR 125", "Suzuki GN 125", "Empire Horse 150"],
    summary: "Filtro de cartucho con empacadura, para cambio de rutina.",
    description: [
      "Filtro de aceite tipo cartucho con su empacadura. Se cambia en cada segundo cambio de aceite, o en cada uno si la moto trabaja todo el día.",
      "Lo llevamos junto al aceite en la mayoría de los pedidos. Pídelos juntos y te lo cotizamos como combo.",
    ],
    specs: [
      { label: "Tipo", value: "Cartucho" },
      { label: "Incluye", value: "Empacadura" },
    ],
    image: null,
    stock: "Disponible",
  },

  // ----------------------------------------------------------- accesorios
  {
    slug: "casco-abatible-negro",
    sku: "KMD-ACC-9007",
    name: "Casco abatible negro mate con visor solar",
    categorySlug: "accesorios",
    brand: "LS2",
    fits: ["Tallas M, L y XL"],
    summary: "Abatible con doble visor y forro desmontable.",
    description: [
      "Casco abatible en negro mate, con visor principal antirrayas y visor solar interno retráctil. Forro interior desmontable y lavable.",
      "Disponible en M, L y XL. Si no sabes tu talla, mide el contorno de la cabeza sobre las cejas y mándanos el número por WhatsApp.",
    ],
    specs: [
      { label: "Tipo", value: "Abatible" },
      { label: "Visor", value: "Doble, con solar interno" },
      { label: "Tallas", value: "M, L, XL" },
    ],
    image: "/productos/casco-abatible-negro.svg",
    stock: "Disponible",
  },
  {
    slug: "espejos-retrovisores",
    sku: "KMD-ACC-9041",
    name: "Par de espejos retrovisores universales",
    categorySlug: "accesorios",
    brand: "Genérico",
    fits: ["Rosca de 8 mm y 10 mm"],
    summary: "Par con adaptadores para rosca de 8 y 10 mm.",
    description: [
      "Par de espejos retrovisores de cuerpo negro con brazo regulable. Incluyen adaptadores para rosca de 8 mm y 10 mm, derecha e izquierda.",
      "Sirven en casi cualquier moto de calle. Si tu manubrio tiene rosca invertida, avísanos y te mandamos el adaptador correcto.",
    ],
    specs: [
      { label: "Presentación", value: "Par" },
      { label: "Rosca", value: "8 mm y 10 mm" },
    ],
    image: null,
    stock: "Disponible",
  },
];

/* -------------------------------------------------------------------- */
/* Validación en build. Si algo aquí falla, el sitio no compila.         */
/* -------------------------------------------------------------------- */

const MAX_SLUG = 30;

function validate(list: Product[]) {
  const seenSlug = new Set<string>();
  const seenSku = new Set<string>();
  for (const p of list) {
    if (!/^[a-z]+(-[a-z]+)*$/.test(p.slug)) {
      throw new Error(
        `[products] slug inválido: "${p.slug}". Solo minúsculas y guiones, sin números.`
      );
    }
    if (p.slug.length > MAX_SLUG) {
      throw new Error(
        `[products] slug de ${p.slug.length} caracteres: "${p.slug}". Máximo ${MAX_SLUG}.`
      );
    }
    if (seenSlug.has(p.slug)) throw new Error(`[products] slug duplicado: "${p.slug}"`);
    if (seenSku.has(p.sku)) throw new Error(`[products] SKU duplicado: "${p.sku}"`);
    if (!categoryBySlug.has(p.categorySlug)) {
      throw new Error(`[products] categoría inexistente "${p.categorySlug}" en "${p.slug}"`);
    }
    seenSlug.add(p.slug);
    seenSku.add(p.sku);
  }
}

validate(products);

/* -------------------------------------------------------------------- */
/* Consultas                                                             */
/* -------------------------------------------------------------------- */

export const productBySlug = new Map(products.map((p) => [p.slug, p]));

export function productsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function countByCategory(categorySlug: string): number {
  return productsByCategory(categorySlug).length;
}

export const featuredProducts = products.filter((p) => p.featured);

/** Marcas de moto presentes en las compatibilidades, para el filtro rápido. */
export const motoBrands = Array.from(
  new Set(
    products.flatMap((p) =>
      p.fits
        .filter((f) => /^(Bera|Empire|Yamaha|Suzuki|Skygo)\b/.test(f))
        .map((f) => f.split(" ")[0])
    )
  )
).sort();

/** Producto relacionado: misma categoría, distinto slug. */
export function relatedProducts(p: Product, limit = 3): Product[] {
  return products
    .filter((o) => o.categorySlug === p.categorySlug && o.slug !== p.slug)
    .slice(0, limit);
}
