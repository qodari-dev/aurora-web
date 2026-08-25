import { ChartSpline, ShieldCheck, Zap, type LucideIcon } from "lucide-react";

import { ConversationFlow } from "@/components/sections/conversation-flow";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

/** Los tintes son decorativos: dan variedad entre tarjetas, no codifican nada. */
const tints = {
  blue: "bg-tint-blue-bg text-tint-blue-fg",
  teal: "bg-tint-teal-bg text-tint-teal-fg",
  violet: "bg-tint-violet-bg text-tint-violet-fg",
} as const;

export async function WhyAurora() {
  const dict = await getDictionary();
  const t = dict.whyAurora;

  /* Los módulos del diagrama salen del mismo diccionario que las pestañas de
     «Módulos de Aurora». Al añadir o renombrar uno allí, aquí se actualiza
     solo; escribir la lista a mano acabaría desfasándose. */
  const moduleNames = [
    dict.growth.customerCare,
    dict.growth.pqrs,
    dict.workflows.schedule,
    dict.workflows.certificates,
    dict.workflows.procedures,
    dict.workflows.collections,
    dict.marketing.campaigns,
    dict.marketing.leads,
    dict.marketing.sales,
  ].map((module) => module.title);

  const cards = [
    { ...t.autonomous, icon: Zap, tint: tints.blue },
    /* TODO: el icono del diseño es una curva con destellos; `ChartSpline` es
       lo más parecido en lucide. Cambiar si hay export propio. */
    { ...t.realtime, icon: ChartSpline, tint: tints.teal },
    { ...t.secure, icon: ShieldCheck, tint: tints.violet },
  ] satisfies {
    title: string;
    description: string;
    icon: LucideIcon;
    tint: string;
  }[];

  return (
    <Section id="porque-aurora">
      <Eyebrow>{t.eyebrow}</Eyebrow>

      {/* El resalte va en un `span` de bloque: fuerza el salto de línea del
          diseño sin depender de dónde caiga el ajuste automático. */}
      <h2 className="mt-5 text-h2 text-brand lg:text-h1">
        {t.titleLead}{" "}
        <span className="block text-highlight">{t.titleHighlight}</span>
      </h2>

      <p className="mt-5 max-w-xl text-body-lg text-ink-body">
        {t.description}
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3 lg:mt-16">
        {cards.map((card) => (
          <article
            key={card.title}
            className="rounded-panel border border-border bg-surface p-6 lg:p-8"
          >
            <div
              className={cn(
                "flex size-14 items-center justify-center rounded-panel",
                card.tint,
              )}
            >
              <card.icon aria-hidden className="size-7" />
            </div>
            <h3 className="mt-6 text-h4 text-brand">{card.title}</h3>
            <p className="mt-3 text-body text-ink-subtle">{card.description}</p>
          </article>
        ))}
      </div>

      <ConversationFlow t={t.flow} modules={moduleNames} />
    </Section>
  );
}
