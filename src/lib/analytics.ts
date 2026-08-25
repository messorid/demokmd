/**
 * Eventos que valen para este negocio. Sin ellos GA4 solo cuenta visitas
 * y no dice nada sobre el catálogo.
 *
 * Como no hay carrito, la conversión ES el clic a WhatsApp. Marcar
 * `whatsapp_click` como conversión en GA4 el día del deploy.
 */
export type TrackEvent =
  | "whatsapp_click"
  | "phone_click"
  | "share_click"
  | "catalog_search";

type Gtag = (command: "event", name: string, params?: Record<string, unknown>) => void;

export function track(event: TrackEvent, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  gtag?.("event", event, params);
}
