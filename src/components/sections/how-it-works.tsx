import { ArrowRight, RotateCcw } from "lucide-react";

import { cn } from "@/lib/utils";

import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * «Cómo funciona», en dos fases (variante B del diseño): la puesta en marcha
 * como línea de tiempo numerada sobre platino, y la operación diaria como
 * ciclo sobre noche. La separación importa: lo primero pasa una vez, lo
 * segundo todos los días.
 */
export async function HowItWorks() {
  const dict = await getDictionary();
  const t = dict.howItWorks;

  return (
    <Section theme="lienzo" id={anchors.howItWorks.slice(1)}>
      <SectionRule labels={t.rule} />

      <div className="flex flex-wrap items-end justify-between gap-8 lg:gap-12">
        <Titular
          className="basis-[36rem]"
          intro={t.intro}
          protagonist={t.protagonist}
          complement={t.complement}
        />
        <p className="max-w-md flex-1 basis-80 text-lead">{t.lead}</p>
      </div>

      {/* Fase 1 — una sola vez */}
      <div className="flex flex-col gap-7">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="text-label font-semibold uppercase">
            {t.phaseOne.label}
          </h3>
          <p className="text-caption uppercase">({t.phaseOne.note})</p>
        </div>

        {/* Sin separación horizontal en escritorio: el aire entre columnas
            lo pone el `pr` de cada paso, y así la línea de un paso llega
            pegada al cuadro del siguiente. Es un único hilo de 01 a 04 con
            la punta de flecha al final, como en el diseño; con `gap-x` la
            línea se partía en cuatro trozos sueltos y la flecha quedaba
            huérfana a mitad de camino. */}
        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
          {t.phaseOne.steps.map((step, index) => {
            const isLast = index === t.phaseOne.steps.length - 1;

            return (
              <li
                key={step.title}
                className={cn("flex flex-col gap-4", !isLast && "lg:pr-7")}
              >
                <span className="font-display text-numeral font-light">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {/* Cuadro + línea: la línea sale del cuadro y cose la fase
                    entera; la última flecha la cierra. */}
                <span aria-hidden className="flex items-center">
                  <span className="size-3.5 shrink-0 bg-accent" />
                  <span
                    className={cn("h-px flex-1 bg-ink", !isLast && "lg:-mr-7")}
                  />
                  {isLast && <ArrowRight className="size-3 shrink-0" />}
                </span>
                <h4 className="text-h4 font-semibold">{step.title}</h4>
                <p className="text-body-sm">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Fase 2 — el ciclo diario, sobre noche */}
      <div
        data-theme="universo"
        className="flex flex-col gap-8 rounded-md bg-surface p-8 text-ink lg:p-12"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h3 className="text-label font-semibold uppercase">
            {t.phaseTwo.label}
          </h3>
          <p className="text-caption uppercase text-accent">
            ({t.phaseTwo.note})
          </p>
        </div>

        <ol className="flex flex-wrap items-stretch gap-4">
          {t.phaseTwo.steps.map((step, index) => (
            <li key={step.title} className="contents">
              {index > 0 && (
                <ArrowRight
                  aria-hidden
                  className="hidden size-6 shrink-0 self-center text-accent sm:block"
                />
              )}
              <div className="flex flex-1 basis-60 flex-col gap-3 border-t-2 border-accent pt-5">
                <span className="font-display text-h3 text-accent">
                  {String(index + 5).padStart(2, "0")}
                </span>
                <h4 className="text-h4 font-medium">{step.title}</h4>
                <p className="text-body-sm text-ink-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="flex items-center gap-3 text-caption uppercase text-ink-muted">
          <RotateCcw aria-hidden className="size-4 shrink-0 text-accent" />
          <span aria-hidden className="h-px flex-1 bg-hairline" />
          {t.phaseTwo.loop}
        </p>
      </div>
    </Section>
  );
}
