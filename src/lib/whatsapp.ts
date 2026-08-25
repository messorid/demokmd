import { site } from "./site";

/**
 * El catálogo no publica precios: cada producto termina en WhatsApp con
 * un mensaje ya redactado. El vendedor recibe SKU y enlace, así no hay
 * ida y vuelta para saber de qué repuesto habla el cliente.
 */
export function waLink(message: string): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function waProduct(p: { name: string; sku: string; slug: string }): string {
  return waLink(
    `Hola ${site.name}, quiero consultar disponibilidad y precio de:\n\n` +
      `• ${p.name}\n` +
      `• Ref. ${p.sku}\n` +
      `${site.url}/repuesto/${p.slug}`
  );
}

export const waGeneral = waLink(
  `Hola ${site.name}, necesito ayuda para ubicar un repuesto.`
);
