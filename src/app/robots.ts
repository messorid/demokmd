import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * No se usa robots.txt para desindexar: bloquear el rastreo impide leer la
 * etiqueta noindex y la URL sigue apareciendo, sin descripción.
 * Tampoco se bloquean CSS ni JS — eso rompe el renderizado y con él la
 * evaluación de mobile-friendliness.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
