"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "./icons";

/**
 * Carrusel horizontal de fichas.
 *
 * Sustituye a la cuadrícula larga: en móvil, nueve categorías apiladas en
 * vertical son metros de scroll. Aquí cada sección ocupa una franja y se
 * pasa con el dedo.
 *
 * Implementado con scroll nativo + scroll-snap, no con una librería:
 *  · el gesto de swipe ya lo da el navegador, con su física real;
 *  · funciona sin JavaScript — degrada a una franja desplazable;
 *  · las flechas son un extra para ratón, no el único modo de avanzar.
 *
 * Las tarjetas se pasan como children desde un componente de servidor, así
 * que el contenido del catálogo no viaja al bundle de cliente.
 *
 * Anchos: ~2 fichas visibles en móvil, ~3 en tablet, ~4 en escritorio, con
 * un trozo de la siguiente asomando. Ese asomo es lo que le dice a la gente
 * que hay más a la derecha; sin él, la mitad no desliza.
 */
export function Carousel({
  titulo,
  descripcion,
  href,
  hrefLabel = "Ver todo",
  children,
  id,
}: {
  titulo: string;
  descripcion?: string;
  href?: string;
  hrefLabel?: string;
  children: React.ReactNode;
  id?: string;
}) {
  const pista = useRef<HTMLUListElement>(null);
  const [alInicio, setAlInicio] = useState(true);
  const [alFinal, setAlFinal] = useState(false);

  const revisar = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    setAlInicio(el.scrollLeft <= 2);
    setAlFinal(el.scrollLeft + el.clientWidth >= el.scrollWidth - 2);
  }, []);

  useEffect(() => {
    revisar();
    const el = pista.current;
    if (!el) return;
    const ro = new ResizeObserver(revisar);
    ro.observe(el);
    return () => ro.disconnect();
  }, [revisar]);

  function mover(dir: 1 | -1) {
    const el = pista.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  }

  const flecha =
    "relative grid size-9 place-items-center rounded-full border border-line-strong bg-surface text-ink " +
    "transition-colors duration-200 hover:border-ink disabled:opacity-30 disabled:hover:border-line-strong " +
    "disabled:cursor-default cursor-pointer";

  return (
    <section id={id} aria-labelledby={`${id ?? titulo}-titulo`}>
      <div className="mb-4">
        {/* El enlace va en la misma línea que el título, no al final de la
            descripción: en móvil una bajada de dos líneas lo empujaba contra
            el texto. */}
        <div className="flex items-center justify-between gap-4">
          <h2
            id={`${id ?? titulo}-titulo`}
            className="min-w-0 text-xl font-bold sm:text-2xl"
          >
            {titulo}
          </h2>

          <div className="flex shrink-0 items-center gap-2">
          {href && (
            <Link
              href={href}
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap text-sm font-semibold text-accent-strong transition-colors duration-200 hover:text-ink cursor-pointer"
            >
              {hrefLabel}
              <ChevronRight className="size-4" />
            </Link>
          )}

          {/* Solo para ratón: en táctil el gesto es el swipe. */}
          <div className="hidden items-center gap-1.5 md:flex">
            <button type="button" onClick={() => mover(-1)} disabled={alInicio} className={flecha}>
              <ChevronRight className="size-4 rotate-180" />
              <span className="sr-only">Anterior</span>
            </button>
            <button type="button" onClick={() => mover(1)} disabled={alFinal} className={flecha}>
              <ChevronRight className="size-4" />
              <span className="sr-only">Siguiente</span>
            </button>
            </div>
          </div>
        </div>

        {descripcion && <p className="mt-1 max-w-xl text-sm text-muted">{descripcion}</p>}
      </div>

      {/*
        role/tabIndex: una zona desplazable tiene que poder recorrerse con
        teclado. Sin tabIndex, quien navega con teclado no llega al contenido
        que queda fuera de vista.
      */}
      <ul
        ref={pista}
        onScroll={revisar}
        tabIndex={0}
        role="region"
        aria-label={titulo}
        /*
          `-mx-4 px-4`: el carrusel sangra hasta el borde de la pantalla para
          que la ficha que asoma no quede cortada por el margen del
          contenedor.

          `scroll-px-4` NO es decorativo: sin él, scroll-snap alinea el primer
          item con el borde del contenedor y se come el padding izquierdo, así
          que la primera ficha queda desalineada respecto al título de la
          sección. scroll-padding mueve el "snapport" al borde del contenido.
        */
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:gap-4 [scrollbar-width:thin]"
      >
        {children}
      </ul>
    </section>
  );
}

/** Ancho de cada ficha dentro del carrusel. Se usa en el <li>. */
export const carouselItem =
  "flex w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23.5%]";
