import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${site.name} — ${site.vertical}`;

/**
 * Imagen que se ve cuando alguien comparte el enlace por WhatsApp.
 *
 * Usa el logo real: se lee del disco en build y se incrusta como data URI,
 * porque next/og no resuelve rutas relativas del sitio. Fondo carbón, que
 * es donde la versión con "motors" en blanco está pensada para ir.
 *
 * Dos detalles del motor (Satori) que hay que respetar aquí:
 *  · `<br />` no salta de línea — cada línea va en su propio elemento.
 *  · la barra roja va fuera del contenedor con padding, o queda flotando
 *    a media anchura en vez de tocar los bordes.
 */
export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo-kmd.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#2e2e2e",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "72px 80px",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoSrc} width={303} height={150} alt="" />

          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 68, fontWeight: 700, color: "#ffffff", lineHeight: 1.1 }}>
              Repuestos y accesorios
            </span>
            <span style={{ fontSize: 68, fontWeight: 700, color: "#ffffff", lineHeight: 1.1 }}>
              para carro y moto
            </span>
            <span style={{ marginTop: 20, fontSize: 31, color: "rgba(255,255,255,0.7)" }}>
              Precios y disponibilidad por WhatsApp
            </span>
          </div>
        </div>

        <div style={{ display: "flex", height: 26, background: "#d22425" }} />
      </div>
    ),
    size
  );
}
