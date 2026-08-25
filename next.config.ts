import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    /*
      Las fichas de demostración usan SVG generados localmente. next/image
      no sirve SVG por el optimizador salvo que se habilite explícitamente.
      Se acompaña de la CSP recomendada, que impide que un SVG ejecute
      script aunque alguien suba uno.

      Cuando entren las fotos reales en JPG/WebP, estas tres líneas se pueden
      borrar sin tocar nada más.
    */
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },

  /*
    Redirects 301. Aquí va la tabla URL por URL cuando haya migración de un
    sitio anterior — nunca todo a la home, que Google trata como soft 404.

    PENDIENTE CLIENTE: si existe un sitio previo con tráfico, exportar de
    Search Console las URLs con impresiones y mapearlas una a una antes del
    cambio de DNS.
  */
  async redirects() {
    // statusCode: 301 en vez de `permanent: true`, que emite 308. Para Google
    // son equivalentes, pero la lista de QA pide 301 y no vale la pena
    // discutirlo en cada revisión.
    return [
      { source: "/productos", destination: "/catalogo", statusCode: 301 },
      { source: "/catalog", destination: "/catalogo", statusCode: 301 },
      { source: "/producto/:slug", destination: "/repuesto/:slug", statusCode: 301 },
    ];
  },
};

export default nextConfig;
