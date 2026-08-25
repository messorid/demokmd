/**
 * Set de iconos propio. SVG con viewBox 24x24, tamaño por className.
 * Nada de emojis como iconos.
 *
 * Todos son decorativos: llevan aria-hidden y el texto accesible lo pone
 * el elemento que los contiene.
 */

type IconProps = { className?: string };

function Stroke({ className = "size-5", children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

/* Marca oficial de WhatsApp (Simple Icons), en relleno. */
export function WhatsAppIcon({ className = "size-5" }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

export function SearchIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Stroke>
  );
}

export function ChevronRight(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="m9 5 7 7-7 7" />
    </Stroke>
  );
}

export function ArrowRight(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Stroke>
  );
}

export function MenuIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Stroke>
  );
}

export function CloseIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Stroke>
  );
}

export function PhoneIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="M6.5 3h3l1.5 4-2 1.5a12 12 0 0 0 6.5 6.5L17 13l4 1.5v3a2.5 2.5 0 0 1-2.7 2.5C10.4 19.5 4.5 13.6 4 5.7A2.5 2.5 0 0 1 6.5 3Z" />
    </Stroke>
  );
}

export function InstagramIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </Stroke>
  );
}

export function CheckIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </Stroke>
  );
}

export function ClockIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 2" />
    </Stroke>
  );
}

export function TruckIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="M3 6h11v10H3z" />
      <path d="M14 9h4l3 3.2V16h-7z" />
      <circle cx="7" cy="18" r="2" />
      <circle cx="17.5" cy="18" r="2" />
    </Stroke>
  );
}

export function WrenchIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="M15.5 3a5.5 5.5 0 0 0-5 7.7L3 18.2 5.8 21l7.5-7.5A5.5 5.5 0 0 0 20 6.3l-3 3-2.3-2.3 3-3A5.5 5.5 0 0 0 15.5 3Z" />
    </Stroke>
  );
}

/** Placeholder de la ficha sin foto: una pieza genérica, no un icono roto. */
export function PartIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <path d="M12 3.2 5.2 7v10L12 20.8 18.8 17V7L12 3.2Z" />
      <path d="M12 3.2v6.3M5.2 7l6.8 2.5M18.8 7 12 9.5M12 9.5v11.3" />
    </Stroke>
  );
}

export function ShareIcon(p: IconProps) {
  return (
    <Stroke {...p}>
      <circle cx="18" cy="5.5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="18.5" r="2.5" />
      <path d="m8.3 10.8 7.4-4M8.3 13.2l7.4 4" />
    </Stroke>
  );
}
