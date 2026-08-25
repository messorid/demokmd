import type { Metadata } from "next";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { FinalCta } from "@/components/sections/final-cta";
import { FaqList } from "@/components/sections/faq-list";
import { JsonLd } from "@/components/json-ld";

import { site } from "@/lib/site";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, faqSchema } from "@/lib/schema";

export const metadata: Metadata = pageMetadata({
  title: "Cómo comprar repuestos | KMD Motors",
  description:
    "Pedido por WhatsApp, formas de pago, tiempos de despacho y garantía. Todo lo que necesitas saber antes de encargar un repuesto en KMD Motors.",
  path: "/como-comprar",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Cómo comprar", path: "/como-comprar" },
];

const pasos = [
  {
    n: "01",
    title: "Ubica la pieza en el catálogo",
    body: "Puedes buscar por el nombre del repuesto, por la referencia KMD o por el modelo de tu moto. Cada ficha lista los modelos en los que entra.",
  },
  {
    n: "02",
    title: "Pulsa el botón de WhatsApp de la ficha",
    body: "El chat se abre con el nombre del repuesto, la referencia y el enlace ya escritos. No tienes que copiar nada ni describir la pieza.",
  },
  {
    n: "03",
    title: "Confirmamos compatibilidad y precio",
    body: "Te pedimos modelo y año, y si hace falta una foto de la pieza que vas a sustituir. Con eso confirmamos que entra y te damos el precio del día.",
  },
  {
    n: "04",
    title: "Pagas y despachamos",
    body: "Cerrado el pedido, sale ese mismo día si estamos en horario de atención. Te enviamos el número de guía cuando corresponde envío.",
  },
];

export default function ComoComprarPage() {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <JsonLd data={[breadcrumbSchema(trail), faqSchema(faqs)]} />
      <Breadcrumbs trail={trail} />

      <header className="mb-10">
        <p className="eyebrow text-accent-strong">Antes de pedir</p>
        <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
          Cómo se compra en KMD Motors
        </h1>
        <p className="mt-4 text-muted">
          No hay carrito ni pasarela de pago. Todo el pedido se cierra por
          WhatsApp, porque así te confirmamos que la pieza entra en tu moto antes
          de que pagues.
        </p>
      </header>

      <section>
        <h2 className="text-xl font-bold">El pedido, paso a paso</h2>
        <ol className="mt-6 space-y-6">
          {pasos.map((p) => (
            <li key={p.n} className="flex gap-4">
              <span className="sku shrink-0 text-sm font-bold text-accent-strong">{p.n}</span>
              <div>
                <h3 className="font-semibold text-ink">{p.title}</h3>
                <p className="mt-1 text-[0.9375rem] text-muted">{p.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold">Por qué el catálogo no muestra precios</h2>
        <p className="mt-4 text-body">
          Porque cambian con frecuencia y un precio viejo publicado no le sirve a
          nadie: ni a ti, que llegas con una cifra que ya no vale, ni a nosotros,
          que tendríamos que desdecirnos en cada chat. Preferimos darte el precio
          del día, en el momento en que preguntas.
        </p>
        <p className="mt-4 text-body">
          Si manejas taller o revendes, las condiciones son distintas de las de
          venta al detal. Dinos qué líneas mueves y armamos la lista con esos
          precios.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-bold">Pago, despacho y garantía</h2>
        {/* PENDIENTE CLIENTE: confirmar métodos de pago aceptados y agencias
            de encomienda con las que trabaja antes de publicar. */}
        <dl className="mt-6 divide-y divide-line border-y border-line">
          <div className="py-4">
            <dt className="font-semibold text-ink">Formas de pago</dt>
            <dd className="mt-1 text-[0.9375rem] text-muted">
              Te indicamos las opciones disponibles en el mismo chat, junto con el
              precio. No pedimos datos de tarjeta por WhatsApp ni por este sitio.
            </dd>
          </div>
          <div className="py-4">
            <dt className="font-semibold text-ink">Tiempos de despacho</dt>
            <dd className="mt-1 text-[0.9375rem] text-muted">
              Lo que está en piso sale el mismo día en horario de atención. Lo que
              marcamos <strong className="font-semibold text-ink">Por encargo</strong>{" "}
              lleva unos días hábiles; te damos el estimado antes de que confirmes.
            </dd>
          </div>
          <div className="py-4">
            <dt className="font-semibold text-ink">Envíos al interior</dt>
            <dd className="mt-1 text-[0.9375rem] text-muted">
              Por agencia de encomienda. El flete lo cubre el cliente y te
              entregamos el número de guía el día del envío.
            </dd>
          </div>
          <div className="py-4">
            <dt className="font-semibold text-ink">Garantía</dt>
            <dd className="mt-1 text-[0.9375rem] text-muted">
              Las piezas de marca llevan la garantía del fabricante contra defecto
              de fábrica. No cubre desgaste normal ni daño por montaje incorrecto.
              Te decimos qué cubre cada pieza antes de la compra.
            </dd>
          </div>
          <div className="py-4">
            <dt className="font-semibold text-ink">Horario de atención</dt>
            <dd className="mt-1 text-[0.9375rem] text-muted">
              {site.hoursDisplay.map((h) => `${h.label}: ${h.value}`).join(". ")}.
            </dd>
          </div>
        </dl>
      </section>

      <section className="mt-12">
        <h2 className="mb-6 text-xl font-bold">Preguntas frecuentes</h2>
        <FaqList items={faqs} />
      </section>

      <div className="py-16">
        <FinalCta
          title="¿Te quedó alguna duda?"
          body="Escríbenos y te respondemos en el mismo chat. Si prefieres, mándanos primero la foto de la pieza y nosotros te decimos qué es y cuánto cuesta."
          context="como-comprar-cierre"
        />
      </div>
    </div>
  );
}
