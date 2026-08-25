import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { categories } from "@/lib/categories";
import { products } from "@/lib/products";

/**
 * Generado desde el contenido tipado, nunca a mano. Si mañana entran las
 * 700 referencias, el sitemap se llena solo.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const fijas: MetadataRoute.Sitemap = [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${site.url}/catalogo`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/como-comprar`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/contacto`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
    { url: `${site.url}/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const cats: MetadataRoute.Sitemap = categories.map((c) => ({
    url: `${site.url}/categoria/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const fichas: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${site.url}/repuesto/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...fijas, ...cats, ...fichas];
}
