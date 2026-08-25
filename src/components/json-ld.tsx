/**
 * Inyecta JSON-LD. El contenido siempre sale de src/lib/schema.ts, que a su
 * vez sale de site.ts y del contenido tipado. Nunca se escribe a mano aquí.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // El objeto lo generamos nosotros, no viene de entrada de usuario.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
