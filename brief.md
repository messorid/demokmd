# Brief — KMD Motors

> **Estado: DEMOSTRACIÓN.** Este brief se armó sin sesión con el cliente. El
> perfil de Instagram (`@kmdmotors_`) está restringido y no es accesible sin
> sesión iniciada, así que **no se pudo verificar ni un solo dato del
> negocio**. Todo lo marcado `PENDIENTE CLIENTE` es un supuesto que hay que
> confirmar antes de que esto pase de demo a sitio publicado.
>
> Mientras `site.demo` sea `true` en `src/lib/site.ts`, el sitio muestra una
> franja roja avisando que el contenido es de ejemplo. Se apaga cambiando
> ese único valor.

---

- **Vertical:** venta de repuestos y accesorios para **carro y moto** →
  schema: `AutoPartsStore` (subtipo real de schema.org; no `LocalBusiness`
  genérico). El subtipo ya cubría las dos líneas, no hubo que cambiarlo
- **Modelo:** catálogo sin precios que termina en WhatsApp. Sin carrito, sin
  pasarela de pago, sin cuentas de usuario
- **Negocio:** KMD Motors / *PENDIENTE CLIENTE: razón social*
- **Base:** Maracay, Aragua
- **Local público:** **no asumido.** `address` está en `null` y el sitio
  publica zonas de despacho, no dirección. Si hay local que el público
  visita, se llena `address` en `site.ts` y aparece solo con eso
- **Idioma:** español de Venezuela (`es-VE`)
- **CTA principal:** **uno solo** — escribir por WhatsApp
- **Destino del lead:** chat de WhatsApp del número de `site.ts`
- **Tipo de build:** multi-página — home, catálogo, 9 categorías, ficha por
  producto, cómo comprar, contacto, privacidad
- **Dominio:** `kmdmotors.com.ve` *(supuesto — PENDIENTE CLIENTE)*
- **Sitio anterior:** ninguno conocido
- **Mantenimiento:** el stack **no lleva CMS**. El catálogo se edita en
  `src/lib/products.ts` y se despliega. Ver la nota de escala más abajo

## Jurisdicción

Cliente venezolano: **no aplican ADA, HIPAA, TCPA, CCPA/CPRA ni las reglas de
la FTC** — son jurisdicción estadounidense. Lo que sí se respetó:

- Teléfono en E.164 con `+58`, formato de visualización local.
- Nada de datos inventados: sin dirección, sin `geo`, sin horarios que el
  cliente no haya confirmado, sin reseñas.
- Accesibilidad implementada igual (contraste AA, foco visible, jerarquía de
  encabezados, `alt`, área táctil de 44 px) porque es buena práctica, no
  porque haya obligación legal.

## Marca

La paleta salió del logo entregado, muestreada píxel a píxel: carbón
`#2E2E2E`, rojo `#D22425`, blanco. Sustituyó por completo al gris industrial
con naranja de seguridad que se había derivado del rubro antes de tener el
logo. Detalles y cálculos de contraste en `brand.json`.

El rojo sobre el carbón da 2.6:1, así que sobre fondo oscuro el rojo solo
aparece como bloque —igual que en el logo— y el texto legible va en blanco.
El CTA en línea también pasó del verde de WhatsApp al rojo de marca: dos
colores saturados juntos reparten la atención en lugar de dirigirla, y el
glifo de WhatsApp ya aporta el reconocimiento de plataforma. El verde queda
solo en el botón flotante de móvil.

## Referencia visual

El cliente pidió que se pareciera a Tiendas Daka. Lo que se tomó de ahí:

- Cabecera con el **buscador como protagonista**, con selector de categoría
  pegado y botón de lupa en bloque, más la franja de categorías debajo.
- **Carrusel de banners** de portada.
- Fila de categorías bajo el banner y **franja de garantías**.
- **Carruseles horizontales de fichas** por sección, en vez de cuadrículas
  largas. Donde Daka pone "Agregar", aquí va "Consultar", que abre WhatsApp
  con la referencia dentro.

Lo que NO se copió, y por qué:

- **Sin autoplay en el banner.** Un carrusel que se mueve solo arrastra el
  contenido mientras alguien lo lee, y obliga a montar pausa, respeto de
  `prefers-reduced-motion` y control de foco para no romper accesibilidad.
- **Sin banners fotográficos.** El cliente todavía no entregó fotos y un
  banner de stock se nota. Los slides son tipográficos y admiten una foto
  detrás cuando lleguen.
- **Sin carrito ni precios.** Es la premisa del proyecto.

Por petición del cliente, **la cabecera no lleva botón de WhatsApp**: en un
catálogo de 700 piezas el buscador es la navegación principal y el CTA ya
está en cada ficha, en los banners y en el botón flotante de móvil.

## Decisiones de producto

**El catálogo no publica precios.** Todo termina en WhatsApp con un mensaje
ya redactado que lleva el nombre de la pieza, la referencia y el enlace de la
ficha. Consecuencia asumida y explicada en `/como-comprar`: sin `price` en el
schema, Google **no** dará resultados enriquecidos de comercio para los
productos. El marcado `Product` se emite sin `offers` — válido y honesto — en
vez de con un `Offer` sin precio, que Rich Results marca como error.

**La mayoría de las fichas no tendrá foto.** De ~700 referencias, se asume que
la minoría llegará fotografiada. Por eso el estado "sin foto" no es un hueco
gris: es una placa técnica con trama industrial, categoría y SKU. Se ve
deliberado y la cuadrícula no se rompe. En la demo hay 19 fichas con imagen y
14 sin imagen justamente para poder ver los dos estados uno al lado del otro.

**Las imágenes de la demo son SVG generados**, no fotos. Llevan una etiqueta
roja "MUESTRA" para que nadie las confunda con producto real. Se generan
con `python scripts/generar-placeholders.py` y se borran cuando lleguen las
fotos del cliente.

## Dos líneas: carro y moto

El negocio vende para las dos, y el sitio lo dice desde el H1 de la portada.
Cómo está resuelto:

- **Un campo `vehiculo` por producto** (`carro` | `moto`) en `products.ts`.
  Sin él, el filtro no puede separarlas: quien busca pastillas para su Aveo
  no quiere ver las de la Owen 150.
- **Las nueve categorías sirven a las dos líneas.** No se duplicó el árbol:
  dos ramas separadas partirían el enlazado interno y dejarían la mitad de
  las páginas con tres referencias cada una. Cada intro de categoría nombra
  ambos vehículos.
- **Filtro de línea** en el catálogo, como botones excluyentes: un repuesto
  es de carro o de moto, nunca de los dos.
- **Las marcas siguen a la línea.** Al elegir "moto" el filtro muestra Bera,
  Empire, Yamaha y Suzuki; al elegir "carro", Chevrolet, Ford, Toyota y
  Hyundai. Y al cambiar de línea se limpian las marcas marcadas: dejar
  "Chevrolet" activo al pasar a moto daría cero resultados sin explicar por
  qué.
- **`/catalogo?v=carro` y `?v=moto`** son enlaces directos a cada línea,
  usados desde los banners y desde los carruseles de la portada.

En la demo hay **21 referencias de moto y 12 de carro**, para que se vean las
dos líneas pobladas.

## Escala: de 33 a 700 referencias

Lo que hay ahora aguanta hasta unos 700 ítems sin cambios de arquitectura:

- El buscador filtra en el cliente sobre un **índice recortado** (sin
  `description` ni `specs`), y pinta de a 24 fichas con "Ver más". El rastreo
  no depende de eso: cada producto entra al índice por su página de categoría
  y por el sitemap.
- `sitemap.ts` se genera solo desde `products.ts` y `categories.ts`.
- `products.ts` **valida en build**: slug duplicado, slug de más de 30
  caracteres, slug con números, SKU duplicado o categoría inexistente rompen
  `npm run build`, no la producción.

Por encima de ~700, el siguiente paso es búsqueda en servidor, no engordar el
componente actual.

**Contrapartida que hay que decirle al cliente:** sin CMS, él no edita el
catálogo. Cargar 700 referencias a mano en TypeScript no es viable — lo
razonable es un script que convierta su lista (Excel, CSV o lo que use el
sistema de la tienda) a `products.ts`. Eso se cotiza aparte y hay que
levantarlo en la reunión, no después.

## Categorías publicadas

Cada una con introducción propia, meta description propia y `<h1>` distinto
del `<title>`. Nada de plantilla con el nombre cambiado.

1. Motor — `/categoria/motor`
2. Frenos — `/categoria/frenos`
3. Transmisión — `/categoria/transmision`
4. Suspensión — `/categoria/suspension`
5. Eléctrico — `/categoria/electrico`
6. Carrocería — `/categoria/carroceria`
7. Cauchos — `/categoria/cauchos`
8. Lubricantes — `/categoria/lubricantes`
9. Accesorios — `/categoria/accesorios`

## Nota sobre las URLs

La regla de "sin números en la URL" se aplicó a los slugs, salvo donde el
número es parte del nombre real del producto — que es la excepción prevista.
En la práctica los slugs quedaron sin dígitos (`kit-arrastre-gn`,
`bateria-gel-moto`) y la designación del modelo vive en el `<h1>`, en el
`<title>` y en la lista de compatibilidades, que es donde la busca la gente.
Todos los paths quedan en 30 caracteres o menos.

## Pendiente del cliente

- [x] ~~Número de WhatsApp~~ — `0424-361.22.20`. **Ojo con el formato:**
      llegó escrito `5804243612220`, que lleva el cero local pegado al código
      de país; así `wa.me` responde "número inválido". En el sitio va como
      `584243612220` (58 + 424 + 3612220), que es E.164 correcto
- [ ] Razón social exacta y RIF, si va en el pie
- [ ] ¿Hay local que el público visita? Si sí: dirección completa. Si no, se
      queda como está
- [ ] Horario real de atención por WhatsApp
- [ ] Zonas donde despacha de verdad (ahora: Maracay, Turmero, Cagua, Palo Negro, La Victoria — **sin confirmar**)
- [ ] Correo de contacto
- [ ] Dominio: cuál, dónde está registrado y a nombre de quién
- [x] ~~Logo~~ — entregado como JPEG. **Falta el vector (SVG/AI/EPS):** el
      JPEG de 704 px es el techo de calidad y se nota en pantalla retina
- [ ] Fotos de producto (aunque sean de teléfono, sobre fondo liso)
- [ ] Métodos de pago aceptados y agencias de encomienda con las que trabaja
- [ ] Términos de garantía por línea de producto
- [ ] El inventario real, en el formato que lo tenga
- [ ] ID de Google Analytics (`NEXT_PUBLIC_GA_ID`)
- [ ] ¿Existe perfil de Google Business? ¿Con acceso?
- [ ] Revisión legal de `/privacidad`

## Lo que no se prometió

No se promete posición en Google. Lo que se entrega es el trabajo y la
medición: sitio estático completo, títulos y descripciones únicos por página,
canonical absoluta, schema válido, sitemap generado desde el contenido, y
GA4 midiendo clic a WhatsApp, clic a teléfono, compartir y búsquedas del
catálogo. Qué posición alcanza cada término lo decide un tercero.
