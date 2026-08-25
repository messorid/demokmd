/**
 * Capturas de revisión visual.
 *
 * No es una prueba de regresión: es la forma de MIRAR la página antes de
 * entregarla. El QA de SEO valida el HTML, pero un encabezado del mismo
 * color que su fondo pasa todas las comprobaciones de marcado y aun así
 * está roto. Eso solo se ve abriendo la página.
 *
 * Además comprueba lo que sí se puede automatizar de ese fallo: recorre
 * todos los encabezados y avisa si el color calculado del texto está
 * demasiado cerca del fondo detrás de él.
 *
 * Uso:
 *   npx next build && npx next start -p 3999
 *   node scripts/capturas.mjs [http://localhost:3999] [carpeta-salida]
 */

import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const BASE = process.argv[2] ?? "http://localhost:3999";
const SALIDA = process.argv[3] ?? "capturas";

const PAGINAS = [
  ["home", "/"],
  ["catalogo", "/catalogo"],
  ["catalogo-filtrado", "/catalogo?cat=frenos"],
  ["catalogo-busqueda", "/catalogo?q=bera"],
  ["catalogo-carro", "/catalogo?v=carro"],
  ["categoria", "/categoria/frenos"],
  ["ficha-con-foto", "/repuesto/pastillas-freno-owen"],
  ["ficha-sin-foto", "/repuesto/carenaje-lateral-owen"],
  ["como-comprar", "/como-comprar"],
  ["contacto", "/contacto"],
  ["404", "/repuesto/no-existe"],
];

const VISTAS = [
  ["escritorio", 1440, 900],
  ["tablet", 768, 1024],
  ["movil", 390, 844],
];

/** Contraste WCAG entre dos colores "rgb(r, g, b)". */
function contraste(a, b) {
  const lum = (c) => {
    const [r, g, b] = c.match(/\d+/g).map(Number).map((v) => v / 255);
    const f = (x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return (x + 0.05) / (y + 0.05);
}

const avisos = [];
const fallos = [];

/**
 * Ninguna página puede desplazarse en horizontal.
 *
 * Se comprueba en cada ancho porque es un fallo que aparece y desaparece con
 * el viewport. Y no basta con mirar los rectángulos de los elementos: un
 * `sr-only` sin ancestro `relative` es position:absolute anclado al bloque
 * contenedor inicial, se escapa de los carruseles y estira el documento sin
 * que ningún elemento visible se salga. Por eso se mide el scrollWidth.
 */
async function revisarDesbordamiento(page, ruta, vista) {
  const r = await page.evaluate(() => {
    const se = document.scrollingElement;
    return { sw: se.scrollWidth, cw: se.clientWidth };
  });
  if (r.sw > r.cw + 1) {
    fallos.push(`${vista} ${ruta}: se desplaza en horizontal (${r.sw}px en ${r.cw}px)`);
  }
}

async function revisarEncabezados(page, ruta) {
  const datos = await page.evaluate(() => {
    const fondoDe = (el) => {
      let n = el;
      while (n && n !== document.documentElement) {
        const c = getComputedStyle(n).backgroundColor;
        if (c && !/rgba\(0, 0, 0, 0\)|transparent/.test(c)) return c;
        n = n.parentElement;
      }
      return getComputedStyle(document.body).backgroundColor;
    };
    return [...document.querySelectorAll("h1, h2, h3, h4")]
      .filter((h) => h.offsetParent !== null && h.textContent.trim())
      .map((h) => ({
        tag: h.tagName,
        texto: h.textContent.trim().slice(0, 48),
        color: getComputedStyle(h).color,
        fondo: fondoDe(h),
      }));
  });

  for (const d of datos) {
    const r = contraste(d.color, d.fondo);
    if (r < 3) {
      avisos.push(
        `${ruta}  ${d.tag} "${d.texto}"  ${r.toFixed(2)}:1  (${d.color} sobre ${d.fondo})`
      );
    }
  }
}

const navegador = await chromium.launch();

for (const [vista, ancho, alto] of VISTAS) {
  const ctx = await navegador.newContext({
    viewport: { width: ancho, height: alto },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  await mkdir(`${SALIDA}/${vista}`, { recursive: true });

  for (const [nombre, ruta] of PAGINAS) {
    await page.goto(BASE + ruta, { waitUntil: "networkidle" });
    await revisarEncabezados(page, ruta);
    await revisarDesbordamiento(page, ruta, vista);
    await page.screenshot({
      path: `${SALIDA}/${vista}/${nombre}.png`,
      fullPage: true,
    });
    console.log(`  ${vista}/${nombre}.png`);
  }
  await ctx.close();
}

await navegador.close();

for (const a of avisos) fallos.push(`encabezado por debajo de 3:1 — ${a}`);

if (fallos.length) {
  console.log(`\n${fallos.length} fallo(s):`);
  for (const f of fallos) console.log("  FALLO:", f);
  process.exit(1);
}
console.log("\nEncabezados legibles y sin desplazamiento horizontal en ninguna vista.");
