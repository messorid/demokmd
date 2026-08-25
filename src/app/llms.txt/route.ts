import { site } from "@/lib/site";
import { categories } from "@/lib/categories";

/**
 * Índice curado en Markdown para agentes de navegación.
 *
 * Honestidad sobre qué es esto: Google confirmó que Search NO lo usa, ni
 * para ranking ni para AI Overviews. No se le vende al cliente como
 * entregable de SEO. Se publica porque cuesta diez minutos.
 *
 * Corto y curado: nunca un espejo en Markdown de cada ficha, que a esta
 * escala sería contenido duplicado por partida doble.
 */
export const dynamic = "force-static";

export function GET() {
  const body = `# ${site.name}

> ${site.vertical} en ${site.city}, ${site.state}. El catálogo no publica
> precios: cada ficha lleva a WhatsApp, donde se cotiza con el precio del día.

## Páginas principales

- [Inicio](${site.url}/): rubro, categorías y repuestos de mayor rotación.
- [Catálogo](${site.url}/catalogo): buscador por pieza, referencia o modelo, con filtro por línea (carro / moto), categoría y marca.
- [Cómo comprar](${site.url}/como-comprar): pedido por WhatsApp, pago, despacho y garantía.
- [Contacto](${site.url}/contacto): horario de atención y canales.
- [Privacidad](${site.url}/privacidad): qué datos recoge el sitio.

## Categorías

${categories.map((c) => `- [${c.name}](${site.url}/categoria/${c.slug}): ${c.teaser}`).join("\n")}

## Notas

- Las fichas de producto viven en ${site.url}/repuesto/{slug}.
- No hay carrito ni pasarela de pago: el pedido se cierra por WhatsApp.
- Zonas de entrega directa: ${site.areaServed.join(", ")}.
`;

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
