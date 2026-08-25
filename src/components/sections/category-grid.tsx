import Link from "next/link";
import { categories } from "@/lib/categories";
import { countByCategory } from "@/lib/products";

/**
 * Fila de categorías, el bloque que va justo bajo el banner en cualquier
 * tienda. Aquí es tipográfico y compacto en vez de las tarjetas con foto de
 * Daka: sin imágenes propias del cliente, nueve tarjetas altas serían nueve
 * huecos grises y metros de scroll en móvil.
 *
 * Tres columnas en móvil: las nueve categorías caben en tres filas y se ven
 * de un vistazo, sin desplazar.
 */
export function CategoryGrid() {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:gap-3 lg:grid-cols-5">
      {categories.map((c) => {
        const n = countByCategory(c.slug);
        return (
          <li key={c.slug}>
            <Link
              href={`/categoria/${c.slug}`}
              className="group flex h-full flex-col items-center justify-center gap-1 rounded-base border border-line bg-surface px-2 py-4 text-center transition-colors duration-200 hover:border-accent hover:bg-accent-soft cursor-pointer sm:py-5"
            >
              <span className="text-sm font-semibold text-ink sm:text-base">{c.name}</span>
              <span className="sku text-[0.6875rem] text-steel">
                {n} {n === 1 ? "ref." : "refs."}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
