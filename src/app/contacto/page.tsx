import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { WaButton } from "@/components/wa-button";
import { JsonLd } from "@/components/json-ld";
import { InstagramIcon, PhoneIcon, ClockIcon, TruckIcon } from "@/components/icons";

import { site, telHref } from "@/lib/site";
import { waGeneral } from "@/lib/whatsapp";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Contacto | KMD Motors",
  description:
    "Escríbenos por WhatsApp para consultar repuestos, precios y despachos. Horario de atención, zonas de entrega y canales de contacto de KMD Motors.",
  path: "/contacto",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Contacto", path: "/contacto" },
];

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />

      <header className="mb-10">
        <p className="eyebrow text-accent-strong">Contacto</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Hablemos por WhatsApp</h1>
        <p className="mt-4 text-muted">
          No usamos formularios de contacto: todo se resuelve más rápido en el
          chat, donde puedes mandarnos la foto de la pieza y nosotros te
          respondemos con el precio del día.
        </p>
      </header>

      <div className="rounded-base border-2 border-ink bg-surface p-6">
        <h2 className="text-lg font-semibold text-ink">
          Consultas, precios y pedidos
        </h2>
        <p className="mt-1.5 text-sm text-muted">
          Ten a mano el modelo de tu moto y el año. Con eso confirmamos
          compatibilidad de una vez.
        </p>
        <WaButton href={waGeneral} context="contacto" size="lg" className="mt-5 w-full sm:w-auto">
          {site.cta}
        </WaButton>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2">
        <section>
          <h2 className="eyebrow mb-3 text-accent-strong">Otros canales</h2>
          <ul className="space-y-3 text-[0.9375rem]">
            <li>
              <a
                href={telHref}
                className="inline-flex min-h-11 items-center gap-2.5 font-medium text-ink transition-colors duration-200 hover:text-accent-strong cursor-pointer"
              >
                <PhoneIcon className="size-4.5 shrink-0 text-steel" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2.5 font-medium text-ink transition-colors duration-200 hover:text-accent-strong cursor-pointer"
              >
                <InstagramIcon className="size-4.5 shrink-0 text-steel" />
                Instagram de KMD Motors
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center gap-2.5 font-medium text-ink transition-colors duration-200 hover:text-accent-strong cursor-pointer"
              >
                <span className="grid size-4.5 shrink-0 place-items-center text-steel" aria-hidden="true">
                  @
                </span>
                {site.email}
              </a>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="eyebrow mb-3 text-accent-strong">Horario de atención</h2>
          <dl className="space-y-2 text-[0.9375rem]">
            {site.hoursDisplay.map((h) => (
              <div key={h.label} className="flex items-baseline justify-between gap-4">
                <dt className="text-muted">{h.label}</dt>
                <dd className="font-medium text-ink">{h.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted">
            <ClockIcon className="mt-0.5 size-4 shrink-0 text-steel" />
            Los mensajes que llegan fuera de horario se responden al abrir.
          </p>
        </section>
      </div>

      {/* Sin local público → no se publica dirección. Se publican las zonas
          reales de despacho. Ver la regla en site.ts. */}
      <section className="mt-10 border-t border-line pt-8">
        <h2 className="text-lg font-semibold">Dónde entregamos</h2>
        <p className="mt-2 flex items-start gap-2 text-[0.9375rem] text-muted">
          <TruckIcon className="mt-0.5 size-4.5 shrink-0 text-steel" />
          <span>
            Entrega directa en {site.areaServed.join(", ")}. Al resto del país,
            envío por agencia de encomienda con número de guía.
          </span>
        </p>
      </section>

      <div className="h-16" />
    </div>
  );
}
