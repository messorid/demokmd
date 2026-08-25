import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name} — ${site.vertical}`,
    short_name: site.name,
    description:
      "Catálogo de repuestos y accesorios para carro y moto. Consultas y precios por WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f7f8",
    theme_color: "#2e2e2e",
    lang: "es-VE",
    icons: [
      { src: "/icon", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
