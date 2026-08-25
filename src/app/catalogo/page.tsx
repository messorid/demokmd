import { Suspense } from "react";
import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { CatalogBrowser, type CatalogItem } from "@/components/catalog-browser";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/json-ld";

import { products, vehicleBrands } from "@/lib/products";
import { categories } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, itemListSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Catálogo de repuestos de carro y moto | KMD",
  description:
    "Repuestos de carro y de moto. Filtra por línea, categoría, marca y disponibilidad, y consulta el precio del día por WhatsApp.",
  path: "/catalogo",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Catálogo", path: "/catalogo" },
];

/**
 * Índice recortado que viaja al navegador: sin `description` ni `specs`,
 * que solo hacen falta en la ficha. Con 700 referencias eso es la
 * diferencia entre un payload manejable y uno absurdo.
 */
const index: CatalogItem[] = products.map((p) => {
  const { description, specs, ...resto } = p;
  void description;
  void specs;
  return resto;
});

export default function CatalogoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4">
      <JsonLd data={[breadcrumbSchema(trail), itemListSchema(products)]} />

      <Breadcrumbs trail={trail} />

      <header className="mb-6 max-w-2xl">
        <p className="eyebrow text-accent-strong">
          {products.length} referencias publicadas
        </p>
        {/* H1 distinto del <title>: quien llegó aquí ya tiene el contexto. */}
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Catálogo de repuestos</h1>
        <p className="mt-3 text-muted">
          Las dos líneas en el mismo buscador: filtra por carro o moto y busca
          por el nombre de la pieza, por la referencia KMD o por el modelo de tu
          vehículo. Ninguna ficha muestra precio: se cotiza por WhatsApp con el
          precio del día.
        </p>
      </header>

      {/*
        CatalogBrowser lee ?q=, ?cat= y ?v= con useSearchParams, así que
        necesita su frontera de Suspense para que la página siga siendo
        estática.
      */}
      <Suspense
        fallback={
          <p className="py-12 text-center text-muted">Cargando el catálogo…</p>
        }
      >
        <CatalogBrowser items={index} categories={categories} marcas={vehicleBrands} />
      </Suspense>

      <div className="py-14">
        <FinalCta
          title="Manejamos más de lo que está publicado"
          body="El catálogo web es una parte del inventario. Si no ves la pieza, escríbenos con el modelo y el año: la buscamos o la encargamos."
          context="catalogo-cierre"
        />
      </div>
    </div>
  );
}
