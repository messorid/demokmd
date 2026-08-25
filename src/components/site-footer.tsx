import Link from "next/link";
import { site, telHref } from "@/lib/site";
import { categories } from "@/lib/categories";
import { waGeneral } from "@/lib/whatsapp";
import { WaButton } from "./wa-button";
import { InstagramIcon, PhoneIcon } from "./icons";
import { Logo } from "./logo";

/**
 * El NAP del footer se lee de site.ts. Si el negocio no tiene local que el
 * público visita (address: null), aquí NO aparece dirección: aparecen las
 * zonas donde despacha. Inventar una dirección para "ayudar al SEO local"
 * es motivo de suspensión del perfil de Google.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="oscuro mt-20 border-t-4 border-accent bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <Logo height={38} />
            <p className="mt-3 max-w-xs text-sm">
              {site.vertical}. Consultas y pedidos por WhatsApp, con respuesta
              el mismo día en horario de atención.
            </p>

            <WaButton href={waGeneral} context="footer" className="mt-5">
              {site.cta}
            </WaButton>

            <ul className="mt-6 space-y-2 text-sm">
              <li>
                <a
                  href={telHref}
                  className="inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  <PhoneIcon className="size-4 shrink-0 text-white/55" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={site.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  <InstagramIcon className="size-4 shrink-0 text-white/55" />
                  Instagram de KMD Motors
                </a>
              </li>
            </ul>
          </div>

          <nav aria-labelledby="footer-catalogo">
            <h2 id="footer-catalogo" className="eyebrow mb-3 text-white">
              Catálogo
            </h2>
            <ul className="space-y-1.5 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/categoria/${c.slug}`}
                    className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-white cursor-pointer"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/catalogo"
                  className="inline-flex min-h-8 items-center font-semibold text-white underline-offset-4 transition-colors duration-200 hover:underline cursor-pointer"
                >
                  Ver el catálogo completo
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow mb-3 text-white">Atención</h2>
            <dl className="space-y-1.5 text-sm">
              {site.hoursDisplay.map((h) => (
                <div key={h.label} className="flex justify-between gap-4">
                  <dt>{h.label}</dt>
                  <dd className="text-white/60">{h.value}</dd>
                </div>
              ))}
            </dl>

            {/* Sin local público → zonas de despacho, nunca una dirección inventada. */}
            <h2 className="eyebrow mt-6 mb-3 text-white">Despachos</h2>
            <p className="text-sm">{site.areaServed.join(" · ")}</p>
            <p className="mt-2 text-sm text-white/60">
              Envíos al resto del país por agencia de encomienda.
            </p>

            <ul className="mt-6 space-y-1.5 text-sm">
              <li>
                <Link
                  href="/como-comprar"
                  className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  Cómo comprar
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  Contacto
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="inline-flex min-h-8 items-center transition-colors duration-200 hover:text-white cursor-pointer"
                >
                  Política de privacidad
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          {/* "C.A." ya trae punto final; se normaliza para no duplicarlo, sin
              depender de cómo el cliente escriba su razón social. */}
          © {year} {site.legalName.replace(/\.$/, "")}. Los precios se cotizan por WhatsApp y varían
          según disponibilidad. Las marcas mencionadas pertenecen a sus
          respectivos titulares.
        </p>
      </div>
    </footer>
  );
}
