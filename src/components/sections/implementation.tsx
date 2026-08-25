import { WhatsappIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { whatsappHref } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

export async function Implementation() {
  const { implementation: t } = await getDictionary();

  const steps = [t.kickoff, t.setup, t.pilot, t.production];

  return (
    /* Banda azul: sin ella van tres secciones blancas seguidas (Seguridad,
       Implementación y Preguntas), dos pantallas y media sin un corte. */
    <Section id="implementacion" className="bg-surface-alt">
      <Eyebrow>{t.eyebrow}</Eyebrow>

      <h2 className="mt-5 text-h2 text-brand lg:text-h1">
        {t.titleLead}{" "}
        <span className="block text-highlight">{t.titleHighlight}</span>
      </h2>

      <p className="mt-5 max-w-xl text-body-lg text-ink-body">
        {t.description}
      </p>

      {/* `items-end` alinea la tarjeta con el final de la lista, como en el
          diseño, en vez de dejarla flotando arriba. */}
      <div className="mt-12 grid gap-10 lg:mt-16 lg:grid-cols-2 lg:items-end lg:gap-16">
        <ol className="flex flex-col gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              {/* Decorativo: el orden ya lo comunica el `<ol>`.
                  Relleno sólido, no el tinte pálido: sobre la banda azul
                  quedaría a 1.11:1 y no se vería el círculo. */}
              <span
                aria-hidden
                className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-pill bg-highlight text-body-sm font-semibold text-ink-inverse"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-body font-semibold text-brand">
                  {step.title}
                </h3>
                <p className="mt-2 text-body text-ink-subtle">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Mismo tratamiento que las tarjetas de Industrias y Cómo funciona
            sobre esta banda: relleno blanco y sombra en lugar de contorno. */}
        <div className="rounded-card bg-surface p-6 shadow-card lg:p-8">
          <div className="flex items-center gap-4">
            {/* El logotipo es un círculo verde con el glifo en blanco; el icono
                por sí solo es únicamente el glifo. */}
            <span className="flex size-14 shrink-0 items-center justify-center rounded-pill bg-whatsapp text-ink-inverse">
              <WhatsappIcon className="size-8" />
            </span>
            <div>
              <p className="text-h4 text-brand lg:text-h3">{t.ctaTitle}</p>
              <p className="mt-1 text-body text-ink-subtle">{t.ctaSubtitle}</p>
            </div>
          </div>

          <Button href={whatsappHref} size="lg" className="mt-6 w-full">
            {t.cta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
