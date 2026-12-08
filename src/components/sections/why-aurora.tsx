import { ArrowRight } from "lucide-react";

import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * «Por qué Aurora»: los tres pilares y, debajo, el recorrido de una
 * conversación en un bloque invertido (noche sobre platino).
 */
export async function WhyAurora() {
  const dict = await getDictionary();
  const t = dict.why;

  return (
    <Section theme="lienzo" id={anchors.why.slice(1)}>
      <SectionRule labels={t.rule} />

      <div className="flex flex-wrap items-end justify-between gap-8 lg:gap-12">
        <Titular
          className="flex-1 basis-[32rem]"
          intro={t.intro}
          protagonist={t.protagonist}
          complement={t.complement}
        />
        <p className="max-w-md flex-1 basis-80 text-lead">{t.lead}</p>
      </div>

      <ol className="grid gap-12 border-t border-ink pt-10 md:grid-cols-3">
        {t.pillars.map((pillar, index) => (
          <li key={pillar.title} className="flex flex-col gap-4">
            <span className="font-display text-h2 font-extrabold text-accent">
              {String(index + 1).padStart(2, "0")}.
            </span>
            <h3 className="text-h3">{pillar.title}</h3>
            <p className="text-body">{pillar.body}</p>
          </li>
        ))}
      </ol>

      {/* Bloque invertido: dentro de una sección clara, el recorrido se
          cuenta sobre noche. `data-theme` basta para darle la vuelta a todos
          los tokens de sus hijos. */}
      <div
        data-theme="universo"
        className="flex flex-col gap-10 rounded-md bg-surface p-8 text-ink lg:gap-12 lg:p-14"
      >
        <div className="flex flex-wrap items-start gap-6 lg:gap-12">
          <div className="flex basis-80 flex-col gap-3">
            <h3 className="font-display text-h3 font-extrabold uppercase">
              {t.flow.title}
            </h3>
            <p className="text-label uppercase text-ink-muted">
              ({t.flow.note})
            </p>
          </div>
          <p className="max-w-2xl flex-1 basis-96 text-lead">{t.flow.body}</p>
        </div>

        <ol className="flex flex-wrap items-stretch gap-4">
          {t.flow.steps.map((step, index) => {
            /* El tercer paso es Aurora: va en turquesa pleno y con algo más
               de ancho, porque es el nudo del recorrido. */
            const isAurora = index === 2;

            return (
              <li
                key={step.label}
                className="contents"
                aria-hidden={undefined}
              >
                {index > 0 && (
                  <ArrowRight
                    aria-hidden
                    className="hidden size-6 shrink-0 self-center text-accent sm:block"
                  />
                )}
                <div
                  className={
                    isAurora
                      ? "flex flex-[1.4_1_16rem] flex-col gap-3 rounded-sm bg-accent p-6 text-on-accent"
                      : "flex flex-1 basis-48 flex-col gap-3 rounded-sm border border-hairline p-6"
                  }
                >
                  <span
                    className={`text-label uppercase ${isAurora ? "" : "text-accent"}`}
                  >
                    {String(index + 1).padStart(2, "0")}. {step.label}
                  </span>
                  <span className="text-body">{step.body}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
