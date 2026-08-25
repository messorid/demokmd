import Image from "next/image";
import { PartIcon } from "./icons";
import { categoryBySlug } from "@/lib/categories";
import type { Product } from "@/lib/products";

/**
 * De ~700 referencias, la mayoría llegará SIN foto. Por eso el estado
 * "sin foto" no es un hueco gris: es una ficha técnica con la trama
 * industrial, la categoría y el SKU. Se ve deliberado y la cuadrícula
 * no se rompe.
 *
 * Cuando el cliente mande fotos reales, se sueltan en /public/productos/
 * y se apunta `image` a la ruta. Nada más cambia.
 */
export function ProductImage({
  product,
  priority = false,
  sizes = "(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw",
  className = "",
}: {
  product: Product;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  const category = categoryBySlug.get(product.categorySlug);

  if (product.image) {
    return (
      <div className={`relative aspect-[4/3] overflow-hidden bg-white ${className}`}>
        <Image
          src={product.image}
          alt={`${product.name} — referencia ${product.sku}`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`hazard relative flex aspect-[4/3] flex-col items-center justify-center gap-2 border-b border-line ${className}`}
      role="img"
      aria-label={`Sin fotografía disponible. ${product.name}, referencia ${product.sku}.`}
    >
      <PartIcon className="size-9 text-steel" />
      <span className="eyebrow text-muted">{category?.name}</span>
      <span className="sku rounded-sm bg-ink px-2 py-0.5 text-[0.6875rem] font-medium text-white">
        {product.sku}
      </span>
    </div>
  );
}
