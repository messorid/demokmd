import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductCard } from "@/components/product-card";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/json-ld";
import { ArrowRight } from "@/components/icons";

import { categories, categoryBySlug } from "@/lib/categories";
import { productsByCategory } from "@/lib/products";
import { buildTitle, pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";

// Cualquier slug fuera de la lista devuelve 404 en vez de renderizar una
// página vacía. Es lo que evita que se cuelen URLs basura al índice.
export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryBySlug.get(slug);
  if (!category) return {};

  return pageMetadata({
    // Formato 2 — categoría + marca. El sujeto es distinto del H1 a propósito.
    title: buildTitle(category.titleSubject),
    description: category.metaDescription,
    path: `/categoria/${category.slug}`,
  });
}

export default async function CategoriaPage({ params }: PageProps<"/categoria/[slug]">) {
  const { slug } = await params;
  const category = categoryBySlug.get(slug);
  if (!category) notFound();

  const items = productsByCategory(slug);
  const otras = categories.filter((c) => c.slug !== slug);

  const trail = [
    { name: "Inicio", path: "/" },
    { name: "Catálogo", path: "/catalogo" },
    { name: category.name, path: `/categoria/${category.slug}` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4">
      <JsonLd data={[breadcrumbSchema(trail), itemListSchema(items)]} />

      <Breadcrumbs trail={trail} />

      <header className="mb-10 max-w-2xl">
        <p className="eyebrow text-accent-strong">
          {items.length} {items.length === 1 ? "referencia" : "referencias"}
        </p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{category.h1}</h1>
        {category.intro.map((p) => (
          <p key={p.slice(0, 24)} className="mt-4 text-muted">
            {p}
          </p>
        ))}
      </header>

      <h2 className="mb-4 text-lg font-semibold">
        Referencias publicadas en {category.name.toLowerCase()}
      </h2>

      {items.length > 0 ? (
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {items.map((p, i) => (
            <li key={p.slug} className="flex">
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-base border border-dashed border-line-strong bg-surface p-8 text-center text-muted">
          Todavía no hemos publicado referencias de esta categoría. Escríbenos y
          te decimos qué tenemos en piso.
        </p>
      )}

      <section className="mt-16 border-t border-line pt-8">
        <h2 className="text-lg font-semibold">Seguir viendo</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {otras.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/categoria/${c.slug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-body transition-colors duration-200 hover:border-ink hover:text-ink cursor-pointer"
              >
                {c.name}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/catalogo"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink-soft cursor-pointer"
            >
              Buscar en todo el catálogo
              <ArrowRight className="size-4" />
            </Link>
          </li>
        </ul>
      </section>

      <div className="py-16">
        <FinalCta
          title={`¿Buscas otra pieza de ${category.name.toLowerCase()}?`}
          body="Publicamos una parte del inventario. Escríbenos con el modelo de tu moto y la pieza exacta: te confirmamos si está en piso o cuánto tarda."
          context={`categoria:${category.slug}`}
        />
      </div>
    </div>
  );
}
