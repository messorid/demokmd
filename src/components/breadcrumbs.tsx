import Link from "next/link";
import { ChevronRight } from "./icons";

export type Crumb = { name: string; path: string };

/**
 * Migas visibles. El BreadcrumbList del JSON-LD se genera del MISMO arreglo
 * (ver schema.ts), así el marcado nunca dice algo distinto de la pantalla.
 */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav aria-label="Ruta de navegación" className="py-4">
      <ol className="flex flex-wrap items-center gap-1 text-sm text-muted">
        {trail.map((c, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={c.path} className="flex items-center gap-1">
              {i > 0 && <ChevronRight className="size-3.5 text-line-strong" aria-hidden="true" />}
              {last ? (
                <span aria-current="page" className="text-body">
                  {c.name}
                </span>
              ) : (
                <Link
                  href={c.path}
                  className="transition-colors duration-200 hover:text-ink cursor-pointer"
                >
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
