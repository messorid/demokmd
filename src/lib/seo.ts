import type { Metadata } from "next";
import { site } from "./site";

export const TITLE_MAX = 60;
export const DESC_MAX = 155;

/** Corta por palabra, nunca a mitad de una. */
export function truncate(input: string, max: number): string {
  if (input.length <= max) return input;
  const cut = input.lastIndexOf(" ", max);
  return (cut > 0 ? input.slice(0, cut) : input.slice(0, max)).trimEnd();
}

/**
 * Los tres formatos de <title> del sitio. No se improvisan otros.
 *
 * 1. Home      → {Rubro} en {Ciudad} | {Negocio}
 * 2. Categoría → {Categoría} para moto | {Negocio}
 * 3. Producto  → {Producto} | {Negocio}
 *
 * Si no cabe en 60, se abrevia la marca — nunca el producto ni la categoría,
 * que son los términos por los que la gente busca.
 */
export function buildTitle(subject: string): string {
  const full = `${subject} | ${site.name}`;
  if (full.length <= TITLE_MAX) return full;

  const short = `${subject} | KMD`;
  if (short.length <= TITLE_MAX) return short;

  return truncate(subject, TITLE_MAX);
}

export function canonical(path: string): string {
  // Next normaliza la raíz sin barra final al resolver alternates.canonical.
  // Se replica aquí para que el BreadcrumbList y el sitemap apunten a la
  // misma cadena exacta que la etiqueta canonical.
  return path === "/" ? site.url : `${site.url}${path}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  /** Ruta a una imagen propia; si falta se usa la OG generada del layout. */
  image?: string | null;
  noindex?: boolean;
};

export function pageMetadata({
  title,
  description,
  path,
  image,
  noindex,
}: PageMetaInput): Metadata {
  const url = canonical(path);
  const desc = truncate(description, DESC_MAX);

  return {
    // absolute: el título ya viene completo con la marca; sin esto la
    // plantilla del layout le pegaría " | KMD Motors" por segunda vez.
    title: { absolute: title },
    description: desc,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title,
      description: desc,
      locale: "es_VE",
      ...(image ? { images: [{ url: `${site.url}${image}` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: desc,
    },
  };
}
