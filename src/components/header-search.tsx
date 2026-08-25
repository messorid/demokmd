"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { SearchIcon, ChevronRight } from "./icons";
import { categories } from "@/lib/categories";

/**
 * Buscador de la cabecera, con el patrón de Daka: selector de categoría
 * pegado al campo y botón de lupa en bloque. Es el elemento más visible
 * del sitio — en una tienda de 700 referencias, buscar es la navegación
 * principal, no un extra.
 *
 * Envía a /catalogo?q=…&cat=…, donde CatalogBrowser lee los parámetros.
 * Es un <form> de verdad: funciona con Enter, con el botón, y el navegador
 * ofrece el historial de búsquedas.
 */
export function HeaderSearch({ className = "" }: { className?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const input = useRef<HTMLInputElement>(null);

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (cat) params.set("cat", cat);
    input.current?.blur();
    router.push(`/catalogo${params.size ? `?${params}` : ""}`);
  }

  return (
    <form
      role="search"
      onSubmit={enviar}
      className={`flex w-full items-stretch overflow-hidden rounded-base bg-white ${className}`}
    >
      {/* El selector se oculta en móvil: ahí el ancho lo necesita el campo,
          y el filtro por categoría vive en el propio catálogo. */}
      <div className="relative hidden shrink-0 border-r border-line md:block">
        <label htmlFor="cat-busqueda" className="sr-only">
          Categoría donde buscar
        </label>
        <select
          id="cat-busqueda"
          value={cat}
          onChange={(e) => setCat(e.target.value)}
          className="h-full cursor-pointer appearance-none bg-transparent py-3 pl-4 pr-9 text-sm text-body outline-none"
        >
          <option value="">Categorías</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <ChevronRight
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 rotate-90 text-steel"
        />
      </div>

      <label htmlFor="q-busqueda" className="sr-only">
        Buscar repuesto por nombre, referencia o modelo de moto
      </label>
      <input
        id="q-busqueda"
        ref={input}
        type="search"
        name="q"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar repuesto, referencia o modelo…"
        autoComplete="off"
        className="min-h-12 w-full min-w-0 bg-transparent px-4 text-base text-ink outline-none placeholder:text-steel"
      />

      <button
        type="submit"
        className="relative flex min-h-12 shrink-0 items-center justify-center bg-accent px-5 text-on-accent transition-colors duration-200 hover:bg-accent-strong cursor-pointer"
      >
        <SearchIcon className="size-5" />
        <span className="sr-only">Buscar</span>
      </button>
    </form>
  );
}
