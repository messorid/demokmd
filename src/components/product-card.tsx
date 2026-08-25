import Link from "next/link";
import { ProductImage } from "./product-image";
import { WaButton } from "./wa-button";
import { categoryBySlug } from "@/lib/categories";
import { waProduct } from "@/lib/whatsapp";
import type { Product } from "@/lib/products";

/**
 * Tarjeta de catálogo, con la estructura de una tienda grande pero sin el
 * precio: donde Daka pone "Agregar", aquí va "Consultar", que abre WhatsApp
 * con el nombre y la referencia de ESTA pieza ya escritos.
 *
 * Dos destinos claros y separados, no una tarjeta-enlace con un botón
 * encima: la imagen y el título llevan a la ficha; el botón, al chat. Por
 * eso no hay superposición estirada (`after:inset-0`) — taparía el botón.
 */
export function ProductCard({ product, priority }: { product: Product; priority?: boolean }) {
  const category = categoryBySlug.get(product.categorySlug);
  const disponible = product.stock === "Disponible";
  const href = `/repuesto/${product.slug}`;

  return (
    <article className="relative flex w-full flex-col overflow-hidden rounded-base border border-line bg-surface transition-colors duration-200 hover:border-line-strong focus-within:border-accent">
      {/* La imagen repite el destino del título: se saca del recorrido de
          teclado y del árbol accesible para no anunciar el mismo enlace dos
          veces seguidas. */}
      <Link href={href} className="block cursor-pointer" tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} priority={priority} />
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
        <p className="eyebrow text-muted">{category?.name}</p>

        <h3 className="text-sm leading-snug font-semibold sm:text-[0.9375rem]">
          <Link
            href={href}
            className="transition-colors duration-200 hover:text-accent-strong cursor-pointer"
          >
            {product.name}
          </Link>
        </h3>

        <p className="sku text-xs text-steel">{product.sku}</p>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
            disponible ? "text-ink" : "text-muted"
          }`}
        >
          {/* El estado no se distingue solo por color: cambia el relleno del
              punto y va acompañado de su texto. */}
          <span
            aria-hidden="true"
            className={`size-2 rounded-full border-2 border-accent ${
              disponible ? "bg-accent" : "bg-transparent"
            }`}
          />
          {product.stock}
        </span>

        <div className="mt-auto pt-3">
          <WaButton
            href={waProduct(product)}
            context={`tarjeta:${product.slug}`}
            size="sm"
            className="w-full"
          >
            Consultar
            <span className="sr-only"> precio de {product.name}</span>
          </WaButton>
        </div>
      </div>
    </article>
  );
}
