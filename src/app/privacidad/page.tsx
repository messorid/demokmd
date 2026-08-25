import type { Metadata } from "next";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Política de privacidad | KMD Motors",
  description:
    "Qué datos recoge este sitio, para qué se usan y cómo pedir que se eliminen. Política de privacidad de KMD Motors.",
  path: "/privacidad",
});

const trail = [
  { name: "Inicio", path: "/" },
  { name: "Privacidad", path: "/privacidad" },
];

/*
  Cliente en Venezuela: NO aplican CCPA/CPRA, HIPAA ni TCPA (jurisdicción
  estadounidense). Esta página cubre lo que el sitio realmente hace:
  analítica de navegación y conversaciones de WhatsApp.

  PENDIENTE CLIENTE: revisión legal antes de publicar en producción.
*/

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-2xl px-4">
      <Breadcrumbs trail={trail} />

      <h1 className="text-3xl font-bold sm:text-4xl">Política de privacidad</h1>
      <p className="mt-4 text-muted">
        Última actualización: agosto de 2026. Esta política explica qué
        información recoge {site.url.replace("https://", "")} y qué hacemos con
        ella.
      </p>

      <div className="mt-10 space-y-8 text-[0.9375rem] text-body">
        <section>
          <h2 className="text-xl font-bold text-ink">Qué datos recogemos</h2>
          <p className="mt-3">
            Este sitio no tiene formularios, cuentas de usuario ni carrito de
            compra. No te pedimos nombre, cédula, dirección ni datos de pago para
            navegarlo.
          </p>
          <p className="mt-3">
            Recogemos datos de navegación agregados a través de Google Analytics:
            páginas vistas, tiempo en el sitio, tipo de dispositivo, ciudad
            aproximada y desde dónde llegaste. También registramos cuándo alguien
            pulsa un botón de WhatsApp, cuándo comparte una ficha y qué términos
            se buscan en el catálogo. Nada de eso te identifica personalmente.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Para qué los usamos</h2>
          <p className="mt-3">
            Para saber qué repuestos se buscan más y cuáles no aparecen en el
            catálogo, y con eso decidir qué inventario publicar. No vendemos ni
            cedemos estos datos a terceros.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Cuando nos escribes por WhatsApp</h2>
          <p className="mt-3">
            La conversación ocurre dentro de WhatsApp, que es un servicio de
            Meta Platforms y se rige por sus propias condiciones. Nosotros
            conservamos el chat para atender tu pedido y responder por la
            garantía de lo que compraste. Puedes pedirnos en cualquier momento
            que borremos esa conversación.
          </p>
          <p className="mt-3">
            No solicitamos datos de tarjeta de crédito ni claves bancarias por
            WhatsApp ni por ningún otro canal. Si recibes un mensaje que dice ser
            de {site.name} y te los pide, no es nuestro.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Cookies</h2>
          <p className="mt-3">
            Google Analytics instala cookies propias para distinguir visitas.
            Puedes bloquearlas desde la configuración de tu navegador; el sitio
            sigue funcionando igual.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Enlaces a otros sitios</h2>
          <p className="mt-3">
            Desde aquí enlazamos a WhatsApp y a nuestro Instagram. Una vez que
            sales de este sitio, aplican las políticas de esas plataformas, no la
            nuestra.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink">Cómo contactarnos</h2>
          <p className="mt-3">
            Para cualquier consulta sobre esta política, o para pedir que
            eliminemos tus datos, escríbenos a{" "}
            <a
              href={`mailto:${site.email}`}
              className="font-medium text-ink underline underline-offset-2 hover:text-accent-strong cursor-pointer"
            >
              {site.email}
            </a>{" "}
            o por{" "}
            <Link
              href="/contacto"
              className="font-medium text-ink underline underline-offset-2 hover:text-accent-strong cursor-pointer"
            >
              los canales de contacto
            </Link>
            .
          </p>
        </section>
      </div>

      <div className="h-16" />
    </div>
  );
}
