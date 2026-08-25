import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { ProductImage } from "@/components/product-image";
import { ProductCard } from "@/components/product-card";
import { WaButton } from "@/components/wa-button";
import { ShareButton } from "@/components/share-button";
import { JsonLd } from "@/components/json-ld";
import { CheckIcon, TruckIcon } from "@/components/icons";

import { products, productBySlug, relatedProducts } from "@/lib/products";
import { categoryBySlug } from "@/lib/categories";
import { waProduct } from "@/lib/whatsapp";
import { buildTitle, canonical, pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, productSchema } from "@/lib/schema";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/repuesto/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = productBySlug.get(slug);
  if (!p) return {};

  return pageMetadata({
    // Formato 3 — producto + marca, abreviando la marca si no cabe en 60.
    title: buildTitle(p.name),
    description: `${p.summary} Compatible con ${p.fits.slice(0, 2).join(" y ")}. Ref. ${p.sku}. Precio y disponibilidad por WhatsApp.`,
    path: `/repuesto/${p.slug}`,
    image: p.image,
  });
}

export default async function RepuestoPage({ params }: PageProps<"/repuesto/[slug]">) {
  const { slug } = await params;
  const p = productBySlug.get(slug);
  if (!p) notFound();

  const category = categoryBySlug.get(p.categorySlug);
  const relacionados = relatedProducts(p);
  const url = canonical(`/repuesto/${p.slug}`);

  const trail = [
    { name: "Inicio", path: "/" },
    { name: "Catálogo", path: "/catalogo" },
    { name: category?.name ?? "Repuestos", path: `/categoria/${p.categorySlug}` },
    { name: p.name, path: `/repuesto/${p.slug}` },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4">
      <JsonLd data={[breadcrumbSchema(trail), productSchema(p)]} />

      <Breadcrumbs trail={trail} />

      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <ProductImage
          product={p}
          priority
          sizes="(min-width: 1024px) 560px, 100vw"
          className="rounded-base border border-line"
        />

        <div>
          <p className="eyebrow text-accent-strong">
            <Link href={`/categoria/${p.categorySlug}`} className="cursor-pointer hover:underline">
              {category?.name}
            </Link>
          </p>

          <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{p.name}</h1>

          <p className="mt-4 text-lg text-muted">{p.summary}</p>

          <dl className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <div className="flex items-center gap-2">
              <dt className="text-muted">Referencia</dt>
              <dd className="sku font-semibold text-ink">{p.sku}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-muted">Marca</dt>
              <dd className="font-semibold text-ink">{p.brand}</dd>
            </div>
            <div className="flex items-center gap-2">
              <dt className="text-muted">Estado</dt>
              <dd className="font-semibold text-ink">{p.stock}</dd>
            </div>
          </dl>

          {/* Caja de conversión. El catálogo no publica precio: este bloque
              es el equivalente al "añadir al carrito" de una tienda normal,
              y dice de frente por qué no hay número. */}
          <div className="mt-8 rounded-base border-2 border-ink bg-surface p-5">
            <p className="font-semibold text-ink">Precio del día por WhatsApp</p>
            <p className="mt-1.5 text-sm text-muted">
              Te llega el chat con el nombre y la referencia ya escritos.
              Confirmamos existencia y precio antes de que pagues nada.
            </p>
            <WaButton
              href={waProduct(p)}
              context={`ficha:${p.slug}`}
              size="lg"
              className="mt-4 w-full"
            >
              Consultar este repuesto
            </WaButton>

            <ul className="mt-4 space-y-1.5 text-sm text-muted">
              <li className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                Verificamos compatibilidad con tu moto antes de despachar
              </li>
              <li className="flex items-start gap-2">
                <TruckIcon className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                Envío por agencia de encomienda a todo el país
              </li>
            </ul>
          </div>

          <div className="mt-5">
            <ShareButton title={p.name} url={url} />
          </div>
        </div>
      </div>

      {/* --------------------------------------------------------- detalle */}
      <div className="mt-16 grid gap-12 lg:grid-cols-2">
        <section>
          <h2 className="text-xl font-bold">Sobre este repuesto</h2>
          {p.description.map((par) => (
            <p key={par.slice(0, 24)} className="mt-4 text-body">
              {par}
            </p>
          ))}
        </section>

        <div className="grid gap-10">
          <section>
            <h2 className="text-xl font-bold">Especificaciones</h2>
            <dl className="mt-4 divide-y divide-line border-y border-line">
              {p.specs.map((s) => (
                <div key={s.label} className="flex justify-between gap-6 py-3 text-[0.9375rem]">
                  <dt className="text-muted">{s.label}</dt>
                  <dd className="text-right font-medium text-ink">{s.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section>
            <h2 className="text-xl font-bold">En qué motos entra</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {p.fits.map((f) => (
                <li
                  key={f}
                  className="rounded-full border border-line-strong bg-surface px-3.5 py-1.5 text-sm text-body"
                >
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              ¿Tu modelo no aparece? Mándanos el año y una foto de la pieza que
              vas a cambiar y te confirmamos antes de que compres.
            </p>
          </section>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="text-xl font-bold">
            Más de {category?.name.toLowerCase()}
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {relacionados.map((r) => (
              <li key={r.slug} className="flex">
                <ProductCard product={r} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="h-16" />
    </div>
  );
}
