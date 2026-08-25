import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

/*
  Favicon. El logo completo es apaisado (521x258) y a 16 px se vuelve un
  borrón, así que la marca se reduce a su parte ownable: KMD.

  Se invierte a propósito — rojo de fondo con las letras en blanco — en vez
  de repetir el rojo sobre carbón del logo: a tamaño de pestaña, rojo sobre
  carbón queda en 2.6:1 y desaparece. El rojo es lo que hace reconocible a
  la marca en una fila de veinte pestañas.
*/
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#d22425",
          color: "#ffffff",
          fontSize: 178,
          fontWeight: 800,
          letterSpacing: "-0.05em",
        }}
      >
        KMD
      </div>
    ),
    size
  );
}
