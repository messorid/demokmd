# -*- coding: utf-8 -*-
"""
Genera las imágenes de muestra de /public/productos.

Existen SOLO para probar el layout con y sin foto antes de que el cliente
mande las suyas. Cuando lleguen las fotos reales (JPG/WebP con el mismo
nombre de archivo), se borran estos SVG, se actualiza `image` en
products.ts y se pueden quitar las tres líneas de `images` en
next.config.ts.

Uso:  python scripts/generar-placeholders.py
"""

import io
import os

W, H = 800, 600
OUT = os.path.join("public", "productos")

INK = "#3f3f46"
STEEL = "#71717a"
LINE = "#d4d4d8"
ACCENT = "#d22425"


def marco(cuerpo: str, etiqueta: str) -> str:
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" role="img">
  <defs>
    <linearGradient id="fondo" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset="1" stop-color="#ececef"/>
    </linearGradient>
    <pattern id="rejilla" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="{LINE}" stroke-width="1" opacity=".45"/>
    </pattern>
  </defs>
  <rect width="{W}" height="{H}" fill="url(#fondo)"/>
  <rect width="{W}" height="{H}" fill="url(#rejilla)"/>
  <g transform="translate({W/2} {H/2})" fill="none" stroke="{INK}" stroke-width="7"
     stroke-linecap="round" stroke-linejoin="round">
{cuerpo}
  </g>
  <g font-family="Arial, Helvetica, sans-serif">
    <rect x="24" y="{H-56}" width="128" height="32" rx="4" fill="{ACCENT}"/>
    <text x="88" y="{H-34}" font-size="15" font-weight="bold" fill="#ffffff"
          text-anchor="middle" letter-spacing="1.5">MUESTRA</text>
    <text x="{W-24}" y="{H-34}" font-size="15" fill="{STEEL}" text-anchor="end"
          letter-spacing="1">{etiqueta}</text>
  </g>
</svg>
"""


def piston():
    return """    <rect x="-90" y="-130" width="180" height="150" rx="10"/>
    <path d="M-90 -85h180M-90 -55h180M-90 -25h180"/>
    <path d="M-30 20v40a30 30 0 0 0 60 0V20"/>
    <path d="M0 60v70"/>
    <circle cx="0" cy="150" r="26"/>"""


def engranaje():
    d = ["    <circle cx='0' cy='0' r='110'/>", "    <circle cx='0' cy='0' r='46'/>"]
    import math
    for i in range(12):
        a = i * math.pi / 6
        x1, y1 = 110 * math.cos(a), 110 * math.sin(a)
        x2, y2 = 145 * math.cos(a), 145 * math.sin(a)
        d.append(f"    <path d='M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}'/>")
    return "\n".join(d)


def pastilla():
    return """    <rect x="-150" y="-70" width="130" height="150" rx="12"/>
    <rect x="-150" y="-70" width="130" height="34" rx="12" stroke-dasharray="10 8"/>
    <rect x="20" y="-70" width="130" height="150" rx="12"/>
    <rect x="20" y="-70" width="130" height="34" rx="12" stroke-dasharray="10 8"/>
    <circle cx="-85" cy="30" r="16"/>
    <circle cx="85" cy="30" r="16"/>"""


def cilindro():
    return """    <rect x="-55" y="-140" width="110" height="200" rx="16"/>
    <path d="M-55 -80h110"/>
    <path d="M0 60v50"/>
    <rect x="-38" y="110" width="76" height="52" rx="10"/>
    <path d="M55 -40h70a26 26 0 0 1 26 26v40"/>"""


def discos():
    return """    <ellipse cx="0" cy="-70" rx="150" ry="42"/>
    <ellipse cx="0" cy="0" rx="150" ry="42"/>
    <ellipse cx="0" cy="70" rx="150" ry="42"/>
    <path d="M-150 -70v140M150 -70v140"/>
    <ellipse cx="0" cy="-70" rx="52" ry="15"/>"""


def resorte():
    d = ["    <path d='M0 -170v34'/>", "    <circle cx='0' cy='-186' r='20'/>",
         "    <path d='M0 150v34'/>", "    <circle cx='0' cy='200' r='20'/>"]
    y = -136
    while y < 150:
        d.append(f"    <path d='M-62 {y} L62 {y + 24}'/>")
        d.append(f"    <path d='M62 {y + 24} L-62 {y + 48}'/>")
        y += 48
    return "\n".join(d)


def bobina():
    return """    <rect x="-130" y="-60" width="180" height="120" rx="16"/>
    <path d="M-130 -20h180M-130 20h180"/>
    <path d="M50 0h60a34 34 0 0 1 34 34v56"/>
    <rect x="118" y="90" width="52" height="70" rx="10"/>
    <path d="M-130 -60l-40-40M-130 60l-40 40"/>"""


def bateria():
    return """    <rect x="-140" y="-100" width="280" height="200" rx="14"/>
    <path d="M-140 -46h280"/>
    <rect x="-104" y="-134" width="56" height="34" rx="6"/>
    <rect x="48" y="-134" width="56" height="34" rx="6"/>
    <path d="M-76 -8v40M-96 12h40M56 12h40"/>"""


def guardafango():
    return """    <path d="M-190 90A190 190 0 0 1 190 90"/>
    <path d="M-140 90A140 140 0 0 1 140 90"/>
    <path d="M-190 90h-34M190 90h34"/>
    <path d="M-165 90v34M165 90v34"/>"""


def caucho():
    import math
    d = ["    <circle cx='0' cy='0' r='190'/>", "    <circle cx='0' cy='0' r='120'/>",
         "    <circle cx='0' cy='0' r='60'/>"]
    for i in range(18):
        a = i * math.pi / 9
        x1, y1 = 128 * math.cos(a), 128 * math.sin(a)
        x2, y2 = 182 * math.cos(a), 182 * math.sin(a)
        d.append(f"    <path d='M{x1:.1f} {y1:.1f}L{x2:.1f} {y2:.1f}' stroke-width='11'/>")
    return "\n".join(d)


def botella():
    return """    <path d="M-70 -80h140v230a20 20 0 0 1-20 20h-100a20 20 0 0 1-20-20Z"/>
    <path d="M-34 -80v-56h68v56"/>
    <rect x="-42" y="-176" width="84" height="40" rx="8"/>
    <rect x="-46" y="-10" width="132" height="86" rx="8" stroke-dasharray="12 9"/>"""


def bujia():
    return """    <rect x="-34" y="-190" width="68" height="70" rx="8"/>
    <path d="M-34 -155h68"/>
    <path d="M-48 -120h96l-14 60h-68Z"/>
    <path d="M-40 -60h80v56h-80Z"/>
    <path d="M-40 -32h80"/>
    <path d="M-22 -4v50"/>
    <path d="M22 -4v34h-30"/>
    <path d="M-22 46h-14"/>"""


def parachoques():
    return """    <path d="M-200 -30h400v70a30 30 0 0 1-30 30h-340a30 30 0 0 1-30-30Z"/>
    <path d="M-200 10h400"/>
    <ellipse cx="-120" cy="45" rx="34" ry="18"/>
    <ellipse cx="120" cy="45" rx="34" ry="18"/>"""


def casco():
    return """    <path d="M-160 40a160 160 0 0 1 320 0v46a30 30 0 0 1-30 30h-260a30 30 0 0 1-30-30Z"/>
    <path d="M-116 -10a120 118 0 0 1 232 20"/>
    <path d="M-160 60h100"/>
    <path d="M116 10h44"/>"""


PIEZAS = {
    "kit-piston-bera-br": (piston(), "MOTOR"),
    "bomba-aceite-gn": (engranaje(), "MOTOR"),
    "pastillas-freno-owen": (pastilla(), "FRENOS"),
    "bomba-freno-trasera-bera": (cilindro(), "FRENOS"),
    "kit-arrastre-gn": (engranaje(), "TRANSMISION"),
    "discos-embrague-horse": (discos(), "TRANSMISION"),
    "amortiguadores-owen": (resorte(), "SUSPENSION"),
    "bobina-encendido-ybr": (bobina(), "ELECTRICO"),
    "bateria-gel-moto": (bateria(), "ELECTRICO"),
    "guardafango-bera": (guardafango(), "CARROCERIA"),
    "caucho-trasero-mixto": (caucho(), "CAUCHOS"),
    "aceite-semisintetico": (botella(), "LUBRICANTES"),
    "casco-abatible-negro": (casco(), "ACCESORIOS"),

    # --- línea carro ---
    "pastillas-freno-aveo": (pastilla(), "FRENOS"),
    "kit-embrague-aveo": (discos(), "TRANSMISION"),
    "bujias-encendido-carro": (bujia(), "ELECTRICO"),
    "bateria-carro": (bateria(), "ELECTRICO"),
    "caucho-carro-turismo": (caucho(), "CAUCHOS"),
    "aceite-sintetico-carro": (botella(), "LUBRICANTES"),
}


def main():
    os.makedirs(OUT, exist_ok=True)
    for slug, (cuerpo, etiqueta) in PIEZAS.items():
        ruta = os.path.join(OUT, f"{slug}.svg")
        with io.open(ruta, "w", encoding="utf-8") as f:
            f.write(marco(cuerpo, etiqueta))
        print("escrito", ruta)


if __name__ == "__main__":
    main()
