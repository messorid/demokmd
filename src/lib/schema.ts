import { site } from "./site";
import type { Product } from "./products";
import { categoryBySlug } from "./categories";
import { canonical } from "./seo";

/**
 * Generadores de JSON-LD.
 *
 * Todo sale de site.ts y del contenido tipado: el schema nunca puede decir
 * algo que el usuario no vea en pantalla.
 *
 * Nota sobre Product: el catálogo NO publica precios, así que no se emite
 * `offers`. Google exige `offers.price` o `priceSpecification` para los
 * resultados enriquecidos de comercio; emitir un `Offer` sin precio genera
 * un error en Rich Results. Se prefiere marcado válido y honesto sin
 * estrellas de comercio a marcado roto. Cuando el cliente decida publicar
 * precios, se añade `offers` aquí y en ningún otro sitio.
 */

const ORG_ID = `${site.url}/#tienda`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    // Subtipo real de schema.org para venta de repuestos. No LocalBusiness genérico.
    "@type": "AutoPartsStore",
    "@id": ORG_ID,
    name: site.name,
    legalName: site.legalName,
    description: `${site.vertical}. Catálogo por WhatsApp.`,
    url: site.url,
    telephone: site.phone,
    email: site.email,
    image: `${site.url}/opengraph-image`,
    ...(site.address ? { address: { "@type": "PostalAddress", ...site.address } } : {}),
    areaServed: site.areaServed.map((name) => ({ "@type": "City", name })),
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: Object.values(site.social),
  };
}

export function productSchema(p: Product) {
  const category = categoryBySlug.get(p.categorySlug);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${canonical(`/repuesto/${p.slug}`)}#producto`,
    name: p.name,
    description: p.summary,
    sku: p.sku,
    category: category?.name,
    brand: { "@type": "Brand", name: p.brand },
    ...(p.image ? { image: `${site.url}${p.image}` } : {}),
    isAccessoryOrSparePartFor: p.fits.map((f) => ({ "@type": "Product", name: f })),
    seller: { "@id": ORG_ID },
    url: canonical(`/repuesto/${p.slug}`),
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: canonical(t.path),
    })),
  };
}

export function itemListSchema(items: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    numberOfItems: items.length,
    itemListElement: items.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: canonical(`/repuesto/${p.slug}`),
      name: p.name,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#sitio`,
    name: site.name,
    url: site.url,
    inLanguage: "es-VE",
    publisher: { "@id": ORG_ID },
  };
}
