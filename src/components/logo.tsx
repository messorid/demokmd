import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Logo del cliente. Dos versiones con transparencia, generadas de
 * public/logo.jpeg con `python scripts/preparar-logo.py`:
 *
 *   claro=false → "motors" en blanco  (fondos carbón: cabecera, pie, hero)
 *   claro=true  → "motors" en carbón  (fondos claros)
 *
 * Proporción original 521x258. La altura manda; el ancho se deriva.
 *
 * PENDIENTE CLIENTE: el original es un JPEG de 704 px. Pedir el vector
 * (SVG/AI/EPS) antes de publicar — en pantalla retina grande se nota.
 */
export function Logo({
  height = 30,
  claro = false,
  priority = false,
  className = "",
}: {
  height?: number;
  claro?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const width = Math.round((height * 521) / 258);

  return (
    <Image
      src={claro ? "/logo-kmd-claro.png" : "/logo-kmd.png"}
      alt={site.name}
      width={width}
      height={height}
      priority={priority}
      className={className}
      style={{ height, width: "auto" }}
    />
  );
}
