import Link from "next/link";
import type { Metadata } from "next";

import { WaButton } from "@/components/wa-button";
import { ProductCard } from "@/components/product-card";
import { Carousel, carouselItem } from "@/components/carousel";
import { HeroBanners } from "@/components/sections/hero-banners";
import { CategoryGrid } from "@/components/sections/category-grid";
import { FaqList } from "@/components/sections/faq-list";
import { FinalCta } from "@/components/sections/final-cta";
import { ArrowRight, ClockIcon, TruckIcon, WrenchIcon, CheckIcon } from "@/components/icons";

import { site } from "@/lib/site";
import { waGeneral } from "@/lib/whatsapp";
import { featuredProducts, productsByVehiculo } from "@/lib/products";
import { faqs } from "@/lib/faqs";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  /*
    Formato 1 — rubro + mercado principal + marca.
    "carro y moto" no cabe con el nombre completo en 60 caracteres, así que
    se abrevia la MARCA. Nunca el rubro ni la ciudad: esos son los términos
    por los que la gente busca.
  */
  title: `Repuestos de carro y moto en ${site.city} | KMD`,
  description:
    "Repuestos para Chevrolet, Ford, Toyota, Bera, Empire y Yamaha. Consulta disponibilidad y precio por WhatsApp, con despacho a todo el país.",
  path: "/",
});

/*
  El primer banner lleva el H1 de la portada, así que ahí es donde tiene que
  quedar claro que se atienden las DOS líneas: carro y moto. El segundo y el
  tercero bajan a cada una por separado, que es como la gente busca.
*/
const banners = [
  {
    eyebrow: "Catálogo por WhatsApp",
    titulo: `Repuestos para carro y moto en ${site.city}`,
    bajada:
      "Dos líneas completas bajo el mismo techo. Busca la pieza, escríbenos y te damos precio y disponibilidad al momento.",
    cta: { texto: "Ver el catálogo", href: "/catalogo" },
    tono: "carbon" as const,
  },
  {
    eyebrow: "Línea carro",
    titulo: "Chevrolet, Ford, Toyota y Hyundai",
    bajada:
      "Frenos, embragues, amortiguadores, baterías, bujías y filtros para los modelos que más ruedan en el país.",
    cta: { texto: "Ver repuestos de carro", href: "/catalogo?v=carro" },
    tono: "rojo" as const,
  },
  {
    eyebrow: "Línea moto",
    titulo: "Bera, Empire, Yamaha y Suzuki",
    bajada:
      "Motor, arrastre, suspensión y accesorios. Lo que se repone seguido lo mantenemos en piso.",
    cta: { texto: "Ver repuestos de moto", href: "/catalogo?v=moto" },
    tono: "carbon" as const,
  },
  {
    eyebrow: "Sin precios viejos",
    titulo: "Te damos el precio del día, no el del mes pasado",
    bajada:
      "Por eso el catálogo no publica cifras. Preguntas por WhatsApp y te respondemos con lo que vale hoy.",
    cta: { texto: "Consultar ahora", href: waGeneral, whatsapp: true },
    tono: "rojo" as const,
  },
];

const ventajas = [
  { icon: ClockIcon, titulo: "Respuesta el mismo día", texto: "En horario de atención" },
  { icon: WrenchIcon, titulo: "Carro y moto", texto: "Las dos líneas" },
  { icon: TruckIcon, titulo: "Despacho nacional", texto: "Con número de guía" },
  { icon: CheckIcon, titulo: "Precio del día", texto: "Por WhatsApp, al momento" },
];

const pasos = [
  {
    n: "01",
    titulo: "Ubicas el repuesto",
    texto: "Filtra por carro o moto y busca por nombre, referencia o modelo.",
  },
  {
    n: "02",
    titulo: "Nos escribes",
    texto: "El botón abre el chat con el nombre y la referencia ya escritos.",
  },
  {
    n: "03",
    titulo: "Te despachamos",
    texto: "Precio del día, confirmación de compatibilidad y salida el mismo día.",
  },
];

/*
  La portada abre un carrusel por LÍNEA, no por categoría.

  Con nueve categorías la página se volvía interminable, y lo primero que
  necesita resolver alguien que entra es "¿esto es para mi carro o solo para
  motos?". Las categorías tienen su propia fila de accesos justo arriba.
*/
const lineas = [
  {
    vehiculo: "carro" as const,
    titulo: "Repuestos de carro",
    descripcion: "Frenos, embragues, suspensión, baterías y filtros.",
  },
  {
    vehiculo: "moto" as const,
    titulo: "Repuestos de moto",
    descripcion: "Motor, arrastre, suspensión, eléctrico y accesorios.",
  },
];

export default function HomePage() {
  return (
    <>
      <HeroBanners banners={banners} />

      {/* Franja de garantías, como la que llevan las tiendas bajo el banner */}
      <section aria-label="Cómo trabajamos" className="border-b border-line bg-surface">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-5 px-4 py-6 lg:grid-cols-4">
          {ventajas.map((v) => (
            <li key={v.titulo} className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-strong">
                <v.icon className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{v.titulo}</span>
                <span className="block text-xs text-muted">{v.texto}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:space-y-14 sm:py-12">
        {/* ------------------------------------------------- categorías */}
        <section aria-labelledby="categorias-titulo">
          <div className="mb-4 flex items-end justify-between gap-4">
            <h2 id="categorias-titulo" className="text-xl font-bold sm:text-2xl">
              Categorías
            </h2>
            <Link
              href="/catalogo"
              className="inline-flex min-h-9 items-center gap-1 whitespace-nowrap text-sm font-semibold text-accent-strong transition-colors duration-200 hover:text-ink cursor-pointer"
            >
              Ver todo
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <CategoryGrid />
        </section>

        {/* ------------------------------------------------- destacados */}
        <Carousel
          id="rotacion"
          titulo="Lo que más sale"
          descripcion="Piezas que mantenemos en piso porque se piden todas las semanas."
          href="/catalogo"
        >
          {featuredProducts.map((p, i) => (
            <li key={p.slug} className={carouselItem}>
              <ProductCard product={p} priority={i < 2} />
            </li>
          ))}
        </Carousel>

        {/* ------------------------------------------------ bloque promo */}
        <section className="oscuro grid gap-6 rounded-base bg-ink px-6 py-8 text-white sm:grid-cols-[1.4fr_1fr] sm:items-center sm:px-10">
          <div>
            <p className="eyebrow text-white/60">¿Trabajas taller o delivery?</p>
            <h2 className="mt-2 text-2xl font-bold sm:text-3xl">
              Condiciones distintas para quien compra seguido
            </h2>
            <p className="mt-3 max-w-md text-white/75">
              Dinos qué líneas mueves y armamos la lista con precios de mayor.
              Aceite y filtros por caja, arrastre por juego.
            </p>
          </div>
          <div className="sm:justify-self-end">
            <WaButton href={waGeneral} context="promo-mayor" size="lg" className="w-full sm:w-auto">
              Pedir lista de mayor
            </WaButton>
          </div>
        </section>

        {/* ----------------------------------------- carruseles por línea */}
        {lineas.map((l) => {
          const items = productsByVehiculo(l.vehiculo);
          if (items.length === 0) return null;
          return (
            <Carousel
              key={l.vehiculo}
              id={l.vehiculo}
              titulo={l.titulo}
              descripcion={l.descripcion}
              href={`/catalogo?v=${l.vehiculo}`}
              hrefLabel="Ver la línea"
            >
              {items.map((p) => (
                <li key={p.slug} className={carouselItem}>
                  <ProductCard product={p} />
                </li>
              ))}
            </Carousel>
          );
        })}

        {/* ---------------------------------------------------- proceso */}
        <section aria-labelledby="proceso-titulo">
          <h2 id="proceso-titulo" className="text-xl font-bold sm:text-2xl">
            Del catálogo al chat en tres pasos
          </h2>
          <ol className="mt-5 grid gap-4 sm:grid-cols-3">
            {pasos.map((p) => (
              <li key={p.n} className="rounded-base border-t-2 border-accent bg-surface p-4">
                <span className="sku text-sm font-bold text-accent-strong">{p.n}</span>
                <h3 className="mt-1.5 text-base font-semibold">{p.titulo}</h3>
                <p className="mt-1 text-sm text-muted">{p.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ------------------------------------------------------ zonas */}
        <section aria-labelledby="zonas-titulo">
          <h2 id="zonas-titulo" className="text-xl font-bold sm:text-2xl">
            Dónde despachamos
          </h2>
          <p className="mt-2 max-w-xl text-sm text-muted">
            Entrega directa en estas zonas y envío por agencia de encomienda al
            resto del país.
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {site.areaServed.map((zona) => (
              <li
                key={zona}
                className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium text-ink"
              >
                <CheckIcon className="size-4 text-accent-strong" />
                {zona}
              </li>
            ))}
          </ul>
        </section>

        {/* -------------------------------------------------------- faq */}
        <section aria-labelledby="faq-titulo" className="mx-auto w-full max-w-3xl">
          <h2 id="faq-titulo" className="mb-4 text-xl font-bold sm:text-2xl">
            Lo que más nos preguntan
          </h2>
          <FaqList items={faqs.slice(0, 3)} />
          <Link
            href="/como-comprar"
            className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink transition-colors duration-200 hover:text-accent-strong cursor-pointer"
          >
            Ver pago, despacho y garantía
            <ArrowRight className="size-4" />
          </Link>
        </section>

        <FinalCta context="home-cierre" />
      </div>
    </>
  );
}
