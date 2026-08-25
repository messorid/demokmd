import Link from "next/link";
import { WaButton } from "@/components/wa-button";
import { ArrowRight } from "@/components/icons";
import { categories } from "@/lib/categories";
import { waGeneral } from "@/lib/whatsapp";

/**
 * 404 útil. Un slug que no existe en products.ts llega aquí gracias a
 * `dynamicParams = false`, y en vez de un callejón sin salida se le ofrece
 * el catálogo y el chat.
 */
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="sku text-sm font-bold text-accent-strong">Error 404</p>
      <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
        Esta página no existe
      </h1>
      <p className="mt-4 text-muted">
        Puede que el repuesto se haya retirado del catálogo o que el enlace esté
        mal copiado. Búscalo en el catálogo o escríbenos y lo ubicamos nosotros.
      </p>

      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href="/catalogo"
          className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-base border-2 border-ink px-7 py-3 font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-white cursor-pointer"
        >
          Ir al catálogo
          <ArrowRight className="size-5" />
        </Link>
        <WaButton href={waGeneral} context="404">
          Preguntar por WhatsApp
        </WaButton>
      </div>

      <nav aria-label="Categorías" className="mt-12">
        <h2 className="eyebrow mb-4 text-muted">Categorías</h2>
        <ul className="flex flex-wrap justify-center gap-2">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/categoria/${c.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line-strong bg-surface px-4 text-sm font-medium text-body transition-colors duration-200 hover:border-ink hover:text-ink cursor-pointer"
              >
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
