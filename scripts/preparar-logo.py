# -*- coding: utf-8 -*-
"""
Prepara el logo del cliente a partir de public/logo.jpeg.

El original es una captura: 704x1521 con el logo pequeño en el centro sobre
un fondo carbón plano. Este script lo recorta a su caja real y le quita el
fondo, generando dos versiones con transparencia:

    public/logo-kmd.png         "motors" en blanco  → fondos oscuros
    public/logo-kmd-claro.png   "motors" en carbón  → fondos claros

Cómo quita el fondo: el arte es plano (tres colores), así que cada píxel se
clasifica contra fondo / rojo / blanco. Los píxeles de borde son una mezcla
P = a*F + (1-a)*FONDO; se resuelve `a` para cada candidato F y se elige el
que dé el residuo más bajo. Eso conserva el antialiasing en vez de dejar el
halo gris que produce un recorte por umbral.

Uso:  python scripts/preparar-logo.py

PENDIENTE CLIENTE: pedir el logo en vector (SVG/AI/EPS). Esto es lo mejor
que se puede sacar de un JPEG de 704 px de ancho; para impresión o para una
cabecera en pantalla retina grande no alcanza.
"""

import os
from PIL import Image

ORIGEN = os.path.join("public", "logo.jpeg")

FONDO = (0x2E, 0x2E, 0x2E)
ROJO = (0xD2, 0x24, 0x25)
BLANCO = (0xFF, 0xFF, 0xFF)
CARBON = (0x2E, 0x2E, 0x2E)

MARGEN = 12          # píxeles de aire alrededor de la caja del logo
UMBRAL_CAJA = 46     # distancia al fondo para considerar que hay tinta


def dist(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5


def caja(im):
    """Caja mínima que contiene todo lo que no es fondo."""
    ancho, alto = im.size
    px = im.load()
    x0, y0, x1, y1 = ancho, alto, 0, 0
    for y in range(alto):
        for x in range(ancho):
            if dist(px[x, y], FONDO) > UMBRAL_CAJA:
                x0, y0 = min(x0, x), min(y0, y)
                x1, y1 = max(x1, x), max(y1, y)
    return (
        max(0, x0 - MARGEN),
        max(0, y0 - MARGEN),
        min(ancho, x1 + 1 + MARGEN),
        min(alto, y1 + 1 + MARGEN),
    )


def resolver(p, frente):
    """
    Dado P = a*F + (1-a)*FONDO, devuelve (a, residuo) para el frente F.
    Se promedia `a` sobre los canales con separación suficiente y se mide
    cuánto se aleja el resultado del píxel real.
    """
    numerador = 0.0
    denominador = 0.0
    for c in range(3):
        d = frente[c] - FONDO[c]
        if abs(d) < 24:
            continue
        numerador += (p[c] - FONDO[c]) * d
        denominador += d * d
    if denominador == 0:
        return 0.0, 1e9
    a = max(0.0, min(1.0, numerador / denominador))
    recompuesto = tuple(a * frente[c] + (1 - a) * FONDO[c] for c in range(3))
    return a, dist(p, recompuesto)


def separar(im, color_texto):
    """Devuelve el logo con canal alfa; el blanco se sustituye por color_texto."""
    ancho, alto = im.size
    origen = im.load()
    salida = Image.new("RGBA", (ancho, alto), (0, 0, 0, 0))
    destino = salida.load()

    for y in range(alto):
        for x in range(ancho):
            p = origen[x, y]

            if dist(p, FONDO) <= 10:
                continue
            if dist(p, ROJO) <= 26:
                destino[x, y] = ROJO + (255,)
                continue
            if dist(p, BLANCO) <= 26:
                destino[x, y] = color_texto + (255,)
                continue

            a_rojo, res_rojo = resolver(p, ROJO)
            a_blanco, res_blanco = resolver(p, BLANCO)
            if res_rojo <= res_blanco:
                a, frente = a_rojo, ROJO
            else:
                a, frente = a_blanco, color_texto

            if a > 0.02:
                destino[x, y] = frente + (int(round(a * 255)),)

    return salida


def main():
    im = Image.open(ORIGEN).convert("RGB")
    recorte = im.crop(caja(im))
    print("recortado a", recorte.size)

    for nombre, color in [
        ("logo-kmd.png", BLANCO),
        ("logo-kmd-claro.png", CARBON),
    ]:
        ruta = os.path.join("public", nombre)
        separar(recorte, color).save(ruta)
        print("escrito", ruta)


if __name__ == "__main__":
    main()
