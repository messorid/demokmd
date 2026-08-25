/**
 * FUENTE ÚNICA DE VERDAD del NAP y de los datos del negocio.
 *
 * Regla: si un dato de esta lista aparece escrito literal en un componente
 * o en un generador de JSON-LD, es un bug. Se importa de aquí.
 *
 * Cliente fuera de EE.UU. (Venezuela): teléfono en E.164 con +58 y
 * dirección en formato local. No aplica ADA/HIPAA/TCPA/CCPA/FTC.
 */

export type Hours = { days: string[]; opens: string; closes: string };

export const site = {
  /** Pon en false antes de entregar: apaga la franja "Demo". */
  demo: true,

  name: "KMD Motors",
  /* PENDIENTE CLIENTE: razón social exacta */
  legalName: "KMD Motors, C.A.",
  /* PENDIENTE CLIENTE: dominio definitivo. Sin barra final. */
  url: "https://kmdmotors.com.ve",

  /** Repuestos y accesorios para moto. Rubro que define el schema. */
  vertical: "Repuestos y accesorios para motos",

  /*
    Número entregado por el cliente: 0424-361.22.20.

    OJO con el formato: wa.me exige E.164 SIN el "+" y SIN el cero inicial
    del formato local. El número llegó escrito como "5804243612220", que
    lleva el 0 de "0424" pegado al código de país; así wa.me responde
    "el número de teléfono compartido por url es inválido".
    Lo correcto es 58 + 424 + 3612220.
  */
  phone: "+584243612220",
  phoneDisplay: "0424-361.22.20",
  /** Mismo número, sin "+" y sin el 0 local — formato que exige wa.me */
  whatsapp: "584243612220",

  /* PENDIENTE CLIENTE */
  email: "ventas@kmdmotors.com.ve",

  /**
   * Solo si hay local físico que el público visita.
   * Si KMD Motors despacha y no atiende público, esto va en null.
   * PENDIENTE CLIENTE: confirmar dirección exacta o poner null.
   */
  address: null as null | {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: "VE";
  },

  /* PENDIENTE CLIENTE: horario real de atención por WhatsApp */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
    { days: ["Saturday"], opens: "08:00", closes: "13:00" },
  ] as Hours[],

  hoursDisplay: [
    { label: "Lunes a viernes", value: "8:00 a. m. – 5:00 p. m." },
    { label: "Sábado", value: "8:00 a. m. – 1:00 p. m." },
    { label: "Domingo", value: "Cerrado" },
  ],

  /** Ciudad base. Gobierna el <title> del home y el copy de cobertura. */
  city: "Maracay",
  state: "Aragua",

  /* PENDIENTE CLIENTE: zonas donde despacha de verdad */
  areaServed: ["Maracay", "Turmero", "Cagua", "Palo Negro", "La Victoria"],

  social: {
    instagram: "https://www.instagram.com/kmdmotors_/",
  } as Record<string, string>,

  /** Se repite en todo el sitio. Un solo CTA principal. */
  cta: "Consultar por WhatsApp",
} as const;

/** Teléfono listo para href="tel:" */
export const telHref = `tel:${site.phone}`;
