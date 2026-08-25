import { WaButton } from "../wa-button";
import { site } from "@/lib/site";
import { waGeneral } from "@/lib/whatsapp";

/**
 * CTA de cierre. Un solo destino, sin distracciones: no lleva enlaces
 * secundarios ni formulario alternativo.
 */
export function FinalCta({
  title = "¿No encuentras la pieza?",
  body = "Mándanos el modelo de tu moto, el año y una foto de lo que vas a cambiar. Te confirmamos disponibilidad y precio en el mismo chat.",
  context = "cierre",
}: {
  title?: string;
  body?: string;
  context?: string;
}) {
  return (
    <section className="oscuro rounded-base border-t-4 border-accent bg-ink px-6 py-12 text-center sm:px-12">
      <p className="eyebrow text-white/60">{site.name}</p>
      <h2 className="mx-auto mt-3 max-w-xl text-3xl font-bold text-white sm:text-4xl">{title}</h2>
      <p className="mx-auto mt-4 max-w-lg text-white/75">{body}</p>
      <WaButton href={waGeneral} context={context} size="lg" className="mt-7">
        {site.cta}
      </WaButton>
      <p className="mt-4 text-sm text-white/50">
        Atendemos {site.hoursDisplay[0].label.toLowerCase()} de{" "}
        {site.hoursDisplay[0].value.toLowerCase()}
      </p>
    </section>
  );
}
