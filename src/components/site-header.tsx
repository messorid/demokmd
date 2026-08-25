"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MenuIcon, CloseIcon, PhoneIcon } from "./icons";
import { Logo } from "./logo";
import { HeaderSearch } from "./header-search";
import { categories } from "@/lib/categories";
import { site, telHref } from "@/lib/site";

/**
 * Cabecera con el patrón de las tiendas grandes (Daka y compañía):
 *
 *   fila 1  logo · buscador grande · teléfono
 *   fila 2  franja de categorías
 *
 * El buscador es el protagonista y NO hay botón de WhatsApp aquí: con el
 * botón flotante en móvil y el CTA en cada ficha, meterlo también en la
 * cabecera le robaba sitio a lo único que sirve para navegar un catálogo de
 * 700 piezas.
 */

const nav = [
  { href: "/catalogo", label: "Catálogo" },
  { href: "/como-comprar", label: "Cómo comprar" },
  { href: "/contacto", label: "Contacto" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = useRef<HTMLElement>(null);

  /*
    Publica la altura real de la cabecera en --header-h para que las barras
    fijas de abajo se peguen justo debajo. Cambia con el ancho, con el aviso
    de demostración y con el menú abierto: un número mágico en el CSS se
    rompería con cualquiera de los tres.
  */
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const publicar = () =>
      document.documentElement.style.setProperty("--header-h", `${el.offsetHeight}px`);
    publicar();
    const ro = new ResizeObserver(publicar);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <header ref={ref} className="oscuro sticky top-0 z-30 bg-ink text-white">
      {site.demo && (
        <p className="bg-accent px-4 py-1 text-center text-xs font-semibold text-on-accent">
          Demostración — contenido e inventario de ejemplo, no comercial
        </p>
      )}

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6">
        <Link
          href="/"
          className="flex shrink-0 items-center cursor-pointer"
          aria-label={`${site.name} — inicio`}
        >
          <Logo height={30} priority className="lg:hidden" />
          <Logo height={38} priority className="hidden lg:block" />
        </Link>

        {/* En md+ el buscador va en esta misma fila; en móvil baja a su
            propia línea para poder ser ancho de verdad. */}
        <HeaderSearch className="hidden md:flex md:max-w-2xl" />

        <div className="ml-auto flex items-center gap-1">
          <a
            href={telHref}
            className="hidden items-center gap-2 rounded-base px-3 py-2 text-sm transition-colors duration-200 hover:bg-white/10 cursor-pointer lg:inline-flex"
          >
            <PhoneIcon className="size-5 shrink-0 text-white/60" />
            <span className="flex flex-col leading-tight">
              <span className="text-xs text-white/55">Llámanos</span>
              <span className="font-semibold">{site.phoneDisplay}</span>
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movil"
            className="relative inline-flex size-11 items-center justify-center rounded-base transition-colors duration-200 hover:bg-white/10 cursor-pointer lg:hidden"
          >
            {open ? <CloseIcon className="size-6" /> : <MenuIcon className="size-6" />}
            <span className="sr-only">{open ? "Cerrar menú" : "Abrir menú"}</span>
          </button>
        </div>
      </div>

      {/* Buscador en móvil: fila propia, ancho completo, siempre visible. */}
      <div className="mx-auto max-w-7xl px-4 pb-3 md:hidden">
        <HeaderSearch />
      </div>

      {/* Franja de categorías: navegación real de tienda y enlazado interno. */}
      <nav
        aria-label="Categorías"
        className="hidden border-t border-white/10 bg-ink-soft lg:block"
      >
        <ul className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3">
          {nav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center whitespace-nowrap border-b-2 px-3 text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border-white text-white"
                      : "border-transparent text-white/80 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}

          <li aria-hidden="true" className="mx-2 h-5 w-px shrink-0 bg-white/15" />

          {categories.map((c) => {
            const active = pathname === `/categoria/${c.slug}`;
            return (
              <li key={c.slug}>
                <Link
                  href={`/categoria/${c.slug}`}
                  aria-current={active ? "page" : undefined}
                  className={`inline-flex min-h-10 items-center whitespace-nowrap border-b-2 px-3 text-sm transition-colors duration-200 cursor-pointer ${
                    active
                      ? "border-white text-white"
                      : "border-transparent text-white/70 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {c.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {open && (
        <div id="menu-movil" className="border-t border-white/10 bg-ink-soft lg:hidden">
          <nav aria-label="Menú" className="mx-auto max-w-7xl px-4 py-3">
            <ul className="flex flex-col">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-12 items-center border-b border-white/10 text-base font-semibold text-white cursor-pointer"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={telHref}
                  className="flex min-h-12 items-center gap-2 border-b border-white/10 text-base text-white cursor-pointer"
                >
                  <PhoneIcon className="size-5 shrink-0 text-white/60" />
                  {site.phoneDisplay}
                </a>
              </li>
            </ul>

            <p className="eyebrow mt-5 mb-2 text-white/50">Categorías</p>
            <ul className="grid grid-cols-2 gap-1 pb-2">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/categoria/${c.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-base px-2 text-[0.9375rem] text-white/85 transition-colors duration-200 hover:bg-white/10 cursor-pointer"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
