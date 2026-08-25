import type { Metadata, Viewport } from "next";
import { Syncopate, Barlow } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WaFloating } from "@/components/wa-button";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";
import { waGeneral } from "@/lib/whatsapp";
import { organizationSchema, websiteSchema } from "@/lib/schema";

/* Syncopate solo para titulares y etiquetas cortas: es una tipografía
   de display, ilegible en párrafo. Barlow lleva todo el texto corrido. */
const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-syncopate",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `Repuestos de carro y moto en ${site.city} | KMD`,
    // Cada página pone su propio título completo; la plantilla es la red
    // de seguridad para las que no lo hagan.
    template: `%s | ${site.name}`,
  },
  description:
    "Catálogo de repuestos y accesorios para carro y moto. Consulta disponibilidad y precio por WhatsApp y recibe respuesta el mismo día.",
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "es_VE",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2e2e2e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="es-VE" className={`${syncopate.variable} ${barlow.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-base focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-on-accent"
        >
          Saltar al contenido
        </a>

        <SiteHeader />

        <main id="contenido" className="flex-1">
          {children}
        </main>

        <SiteFooter />
        <WaFloating href={waGeneral} />

        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
