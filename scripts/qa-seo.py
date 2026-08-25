# -*- coding: utf-8 -*-
"""
QA de SEO sobre el sitio ya construido.

Lee el sitemap del servidor local, descarga cada página y comprueba lo que
la lista de entrega exige: título único y ≤60, description única y ≤155,
canonical absoluta y correcta, un solo H1 distinto del título, jerarquía de
encabezados sin saltos, imágenes con alt y URLs ≤40 caracteres.

Uso:
    npx next build && npx next start -p 3999
    python scripts/qa-seo.py [http://localhost:3999]
"""

import re
import sys
import urllib.request
from collections import defaultdict

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3999"
CANONICAL_HOST = "https://kmdmotors.com.ve"

TITLE_MAX = 60
DESC_MAX = 155
PATH_MAX = 40

fallos = []
avisos = []


def get(url):
    with urllib.request.urlopen(url, timeout=20) as r:
        return r.read().decode("utf-8", "replace")


def uno(patron, html, grupo=1):
    m = re.search(patron, html, re.I | re.S)
    return m.group(grupo).strip() if m else None


def texto(s):
    s = re.sub(r"<[^>]+>", "", s)
    return re.sub(r"\s+", " ", s).strip()


def main():
    xml = get(f"{BASE}/sitemap.xml")
    urls = re.findall(r"<loc>([^<]+)</loc>", xml)
    if not urls:
        fallos.append("El sitemap no devolvió ninguna URL")
        return

    titulos = defaultdict(list)
    descripciones = defaultdict(list)

    for u in urls:
        path = u.replace(CANONICAL_HOST, "") or "/"
        html = get(BASE + path)

        # --- URL
        if len(path) > PATH_MAX:
            fallos.append(f"{path}: path de {len(path)} caracteres (máx {PATH_MAX})")

        # --- title
        title = uno(r"<title>(.*?)</title>", html)
        if not title:
            fallos.append(f"{path}: sin <title>")
        else:
            titulos[title].append(path)
            if len(title) > TITLE_MAX:
                fallos.append(f"{path}: título de {len(title)} caracteres — {title}")

        # --- description
        desc = uno(r'<meta name="description" content="(.*?)"', html)
        if not desc:
            fallos.append(f"{path}: sin meta description")
        else:
            descripciones[desc].append(path)
            if len(desc) > DESC_MAX:
                fallos.append(f"{path}: description de {len(desc)} caracteres")

        # --- canonical
        canon = uno(r'<link rel="canonical" href="(.*?)"', html)
        # Next normaliza la raíz sin barra final; el sitemap la emite igual.
        esperado = CANONICAL_HOST + ("" if path == "/" else path)
        if canon != esperado:
            fallos.append(f"{path}: canonical {canon!r}, se esperaba {esperado!r}")

        # --- H1
        h1s = re.findall(r"<h1[^>]*>(.*?)</h1>", html, re.I | re.S)
        if len(h1s) != 1:
            fallos.append(f"{path}: {len(h1s)} elementos H1 (debe haber exactamente 1)")
        elif title and texto(h1s[0]) == title:
            fallos.append(f"{path}: el H1 es idéntico al <title>")

        # --- jerarquía de encabezados sin saltos
        niveles = [int(n) for n in re.findall(r"<h([1-4])[^>]*>", html, re.I)]
        anterior = 0
        for n in niveles:
            if anterior and n > anterior + 1:
                avisos.append(f"{path}: salto de H{anterior} a H{n}")
                break
            anterior = n

        # --- imágenes con alt
        for img in re.findall(r"<img\b[^>]*>", html, re.I):
            if not re.search(r'\balt="[^"]+"', img):
                fallos.append(f"{path}: <img> sin alt descriptivo")
                break

        # --- lang
        if not re.search(r'<html[^>]+lang="es', html, re.I):
            fallos.append(f"{path}: falta lang en <html>")

        # --- restos de trabajo
        if "PENDIENTE CLIENTE" in html or "lorem ipsum" in html.lower():
            fallos.append(f"{path}: marca de trabajo visible en el HTML")

        print(f"  revisada {path}")

    for t, paths in titulos.items():
        if len(paths) > 1:
            fallos.append(f"título duplicado en {', '.join(paths)} — {t}")
    for d, paths in descripciones.items():
        if len(paths) > 1:
            fallos.append(f"description duplicada en {', '.join(paths)}")

    # --- archivos de ruta
    for ruta, aguja in [
        ("/robots.txt", "Sitemap:"),
        ("/llms.txt", "# KMD Motors"),
        ("/manifest.webmanifest", "short_name"),
    ]:
        try:
            if aguja not in get(BASE + ruta):
                fallos.append(f"{ruta}: no contiene {aguja!r}")
        except Exception as e:
            fallos.append(f"{ruta}: no accesible ({e})")

    if "Disallow: /_next" in get(BASE + "/robots.txt"):
        fallos.append("robots.txt bloquea /_next — rompe el renderizado de CSS y JS")


main()

print()
print(f"URLs revisadas contra {BASE}")
if avisos:
    print(f"\n{len(avisos)} aviso(s):")
    for a in avisos:
        print("  -", a)
if fallos:
    print(f"\n{len(fallos)} FALLO(S):")
    for f in fallos:
        print("  FALLO:", f)
    sys.exit(1)
print("\nSin fallos.")
