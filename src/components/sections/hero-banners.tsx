"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight, WhatsAppIcon } from "../icons";
import { track } from "@/lib/analytics";

/**
 * Carrusel de banners de portada, el bloque que abre las tiendas grandes.
 *
 * Dos diferencias deliberadas con el de Daka:
 *
 *  1. No hay autoplay. Un carrusel que se mueve solo arrastra el contenido
 *     fuera de vista mientras alguien lo está leyendo, y obliga a montar
 *     pausa, respeto de prefers-reduced-motion y control de foco para no
 *     romper accesibilidad. Se pasa con el dedo o con las flechas.
 *  2. Los banners son tipográficos, no fotográficos: el cliente todavía no
 *     entregó fotos y un banner con imagen de stock se nota a la legua.
 *     Cuando lleguen sus fotos, cada slide admite una detrás.
 */

type Banner = {
  eyebrow: string;
  titulo: string;
  bajada: string;
  cta: { texto: string; href: string; whatsapp?: boolean };
  tono: "carbon" | "rojo";
};

export function HeroBanners({ banners }: { banners: Banner[] }) {
  const pista = useRef<HTMLUListElement>(null);
  const [activo, setActivo] = useState(0);

  const alDesplazar = useCallback(() => {
    const el = pista.current;
    if (!el) return;
    setActivo(Math.round(el.scrollLeft / el.clientWidth));
  }, []);

  function ir(i: number) {
    const el = pista.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }

  const flecha =
    "absolute top-1/2 z-10 hidden size-10 -translate-y-1/2 place-items-center rounded-full " +
    "bg-white/90 text-ink transition-colors duration-200 hover:bg-white cursor-pointer md:grid";

  return (
    <div className="relative">
      <ul
        ref={pista}
        onScroll={alDesplazar}
        tabIndex={0}
        role="region"
        aria-label="Destacados"
        className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {banners.map((b, i) => {
          /*
            El primer banner lleva el H1 de la portada; los demás, H2.
            El tema de la página es el del banner principal, así que ahí es
            donde va — y sigue habiendo exactamente uno. Si todos fueran H2,
            la home se quedaría sin H1, que es justo la regresión que
            introdujo la primera versión de este carrusel.
          */
          const Titulo = i === 0 ? "h1" : "h2";
          return (
          <li key={b.titulo} className="w-full shrink-0 snap-center">
            <div
              className={`oscuro flex min-h-[19rem] flex-col justify-center px-6 py-12 text-center sm:min-h-[22rem] sm:px-12 sm:text-left ${
                b.tono === "rojo" ? "bg-accent text-on-accent" : "bg-ink text-white"
              }`}
            >
              <p
                className={`eyebrow ${
                  b.tono === "rojo" ? "text-on-accent/70" : "text-white/60"
                }`}
              >
                {b.eyebrow}
              </p>

              <span
                aria-hidden="true"
                className={`mx-auto mt-3 block h-1.5 w-14 sm:mx-0 ${
                  b.tono === "rojo" ? "bg-on-accent/80" : "bg-accent"
                }`}
              />

              <Titulo className="mt-5 text-3xl leading-[1.1] font-bold sm:text-4xl lg:text-5xl">
                {b.titulo}
              </Titulo>

              <p
                className={`mx-auto mt-4 max-w-lg text-base sm:mx-0 sm:text-lg ${
                  b.tono === "rojo" ? "text-on-accent/85" : "text-white/75"
                }`}
              >
                {b.bajada}
              </p>

              <div className="mt-7 flex justify-center sm:justify-start">
                {b.cta.whatsapp ? (
                  <a
                    href={b.cta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("whatsapp_click", { context: "banner" })}
                    className={`inline-flex min-h-12 items-center gap-2.5 rounded-base px-7 font-semibold transition-colors duration-200 cursor-pointer ${
                      b.tono === "rojo"
                        ? "bg-white text-accent-strong hover:bg-white/90"
                        : "bg-accent text-on-accent hover:bg-accent-strong"
                    }`}
                  >
                    <WhatsAppIcon className="size-5" />
                    {b.cta.texto}
                  </a>
                ) : (
                  <Link
                    href={b.cta.href}
                    className={`inline-flex min-h-12 items-center gap-2.5 rounded-base px-7 font-semibold transition-colors duration-200 cursor-pointer ${
                      b.tono === "rojo"
                        ? "bg-white text-accent-strong hover:bg-white/90"
                        : "bg-accent text-on-accent hover:bg-accent-strong"
                    }`}
                  >
                    {b.cta.texto}
                    <ChevronRight className="size-5" />
                  </Link>
                )}
              </div>
            </div>
          </li>
          );
        })}
      </ul>

      <button
        type="button"
        onClick={() => ir(Math.max(0, activo - 1))}
        disabled={activo === 0}
        className={`${flecha} left-4 disabled:opacity-0`}
      >
        <ChevronRight className="size-5 rotate-180" />
        <span className="sr-only">Banner anterior</span>
      </button>
      <button
        type="button"
        onClick={() => ir(Math.min(banners.length - 1, activo + 1))}
        disabled={activo === banners.length - 1}
        className={`${flecha} right-4 disabled:opacity-0`}
      >
        <ChevronRight className="size-5" />
        <span className="sr-only">Banner siguiente</span>
      </button>

      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {banners.map((b, i) => (
          <button
            key={b.titulo}
            type="button"
            onClick={() => ir(i)}
            aria-current={i === activo ? "true" : undefined}
            className={`relative h-2 rounded-full transition-all duration-200 cursor-pointer ${
              i === activo ? "w-6 bg-white" : "w-2 bg-white/45 hover:bg-white/70"
            }`}
          >
            <span className="sr-only">Ir al banner {i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
