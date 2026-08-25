import {
  Bot,
  ChartLine,
  Headphones,
  MessagesSquare,
  Plug,
  ScanSearch,
  SlidersHorizontal,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { howItWorksHref } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

/** Destino del botón «Ver cómo funciona» del hero. */
const sectionId = howItWorksHref.replace("#", "");

type Step = { title: string; description: string; icon: LucideIcon };

export async function HowItWorks() {
  const { howItWorks: t } = await getDictionary();

  /* TODO: iconos aproximados con lucide; el Figma usa unos propios. */

  /* Lo que montamos nosotros antes de arrancar. */
  const setupSteps = [
    { ...t.diagnosis, icon: ScanSearch },
    { ...t.setup, icon: SlidersHorizontal },
    { ...t.integration, icon: Plug },
    { ...t.channels, icon: MessagesSquare },
  ] satisfies Step[];

  /* Lo que ocurre cada día una vez Aurora está en marcha. */
  const runSteps = [
    { ...t.assist, icon: Bot },
    { ...t.handoff, icon: Headphones },
    { ...t.measure, icon: ChartLine },
  ] satisfies Step[];

  return (
    <Section id={sectionId} className="bg-surface-alt">
      <Eyebrow>{t.eyebrow}</Eyebrow>

      {/* `max-w` en `em`: mantiene el corte del diseño ("…operando / en
          semanas…") y escala con el tamaño de fuente. */}
      <h2 className="mt-5 max-w-[13em] text-h2 text-brand lg:text-h1">
        {t.title}
      </h2>

      <p className="mt-5 max-w-xl text-body-lg text-ink-body">
        {t.description}
      </p>

      {/* Dos fases en vez de una lista corrida: el lector distingue de un
          vistazo lo que hacemos nosotros de lo que pasa cuando ya opera.
          La distinción va en el rótulo además del color — el color por sí
          solo no puede cargar el significado (WCAG 1.4.1). */}
      <div className="mt-12 space-y-12 lg:mt-16">
        <Phase label={t.phaseSetup} tone="blue" steps={setupSteps} start={1} />
        <Phase label={t.phaseRun} tone="teal" steps={runSteps} start={5} />
      </div>
    </Section>
  );
}

/** Paleta por fase: recuadro del icono, número y guion del rótulo. */
const tones = {
  blue: {
    icon: "bg-tint-blue-bg text-tint-blue-fg",
    number: "text-highlight",
    dash: "bg-tint-blue-fg",
  },
  teal: {
    icon: "bg-tint-teal-bg text-tint-teal-fg",
    number: "text-tint-teal-fg",
    dash: "bg-tint-teal-fg",
  },
} as const;

type PhaseProps = {
  label: string;
  tone: keyof typeof tones;
  steps: Step[];
  /** Número del primer paso: la numeración es continua entre fases. */
  start: number;
};

function Phase({ label, tone, steps, start }: PhaseProps) {
  const { icon, number, dash } = tones[tone];

  return (
    <section>
      <h3 className="flex items-center gap-3 text-body font-semibold text-brand">
        <span aria-hidden className={cn("h-px w-8", dash)} />
        {label}
      </h3>

      {/* Cada fase ocupa su propia fila completa: 4 columnas arriba, 3 abajo. */}
      <ol
        start={start}
        className={cn(
          "mt-6 grid gap-6 sm:grid-cols-2",
          steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-card bg-surface p-6 shadow-card"
          >
            <div className="flex items-center gap-3">
              {/* El número es decorativo: el orden ya lo da el `<ol>`. */}
              <span
                aria-hidden
                className={cn(
                  "text-h1 leading-none font-semibold opacity-30",
                  number,
                )}
              >
                {String(start + index).padStart(2, "0")}
              </span>
              <span
                className={cn(
                  "flex size-12 items-center justify-center rounded-panel",
                  icon,
                )}
              >
                <step.icon aria-hidden className="size-6" />
              </span>
            </div>

            <h4 className="mt-5 text-body font-semibold text-brand">
              {step.title}
            </h4>
            <p className="mt-3 text-body text-ink-subtle">{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
