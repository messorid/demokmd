"use client";

import { WhatsAppIcon } from "./icons";
import { track } from "@/lib/analytics";

type Variant = "primary" | "outline" | "dark";
type Size = "sm" | "md" | "lg";

/*
  OJO con `className`: sirve para espaciado, ancho y color, pero NO para
  cambiar el `display`. Tailwind v4 emite `.inline-flex` DESPUÉS de
  `.hidden`, así que con la misma especificidad gana el que está aquí
  quemado y un `hidden` pasado desde fuera no oculta nada — falla en
  silencio, sin error de compilación.

  Si hace falta un botón que aparezca solo en cierto ancho, se envuelve en
  un contenedor que sí lleve el `hidden`, o se oculta la etiqueta en vez del
  botón (que es lo que hace la cabecera).
*/
const base =
  // `relative`: los botones llevan texto sr-only dentro, y sr-only es
  // position:absolute — sin ancestro posicionado se ancla al bloque
  // contenedor inicial y se escapa del carrusel, inflando el ancho del
  // documento. Ver la nota en globals.css.
  "relative inline-flex items-center justify-center gap-2.5 rounded-base font-semibold " +
  "transition-colors duration-200 cursor-pointer min-h-11";

/*
  El CTA del cuerpo va en el rojo de marca, no en el verde de WhatsApp: junto
  al logo, dos colores saturados compitiendo reparten la atención en lugar de
  dirigirla. El icono de WhatsApp ya aporta el reconocimiento de plataforma.
  El verde se reserva al botón flotante de móvil (ver WaFloating).
*/
const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong",
  outline: "border-2 border-ink text-ink hover:bg-ink hover:text-white",
  dark: "bg-ink text-white hover:bg-ink-soft",
};

const sizes: Record<Size, string> = {
  // sm: para la tarjeta del catálogo, donde el ancho es el de la ficha.
  sm: "px-3 py-2 text-sm",
  md: "px-5 py-2.5 text-[0.9375rem]",
  lg: "px-7 py-3.5 text-base",
};

export function WaButton({
  href,
  children,
  variant = "primary",
  size = "md",
  context,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  /** Dónde se pulsó: "hero", "ficha:kit-arrastre-gn", "footer"… */
  context: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { context })}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
    </a>
  );
}

/** Botón fijo en mobile. El catálogo se navega con el pulgar. */
export function WaFloating({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { context: "flotante" })}
      className="fixed bottom-4 right-4 z-40 flex size-14 items-center justify-center rounded-full bg-wa text-on-wa shadow-lg shadow-ink/25 transition-transform duration-200 hover:bg-wa-strong motion-safe:hover:scale-105 md:hidden cursor-pointer"
    >
      <WhatsAppIcon className="size-7" />
      <span className="sr-only">Escribir por WhatsApp</span>
    </a>
  );
}
