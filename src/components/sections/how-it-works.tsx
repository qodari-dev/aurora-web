import {
  CodeXml,
  MousePointerClick,
  SquareCheckBig,
  Sun,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { howItWorksHref } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/** Destino del botón «Ver cómo funciona» del hero. */
const sectionId = howItWorksHref.replace("#", "");

export async function HowItWorks() {
  const { howItWorks: t } = await getDictionary();

  /* TODO: iconos aproximados con lucide; el Figma usa unos propios. */
  const steps = [
    { ...t.diagnosis, icon: MousePointerClick },
    { ...t.setup, icon: Sun },
    { ...t.integration, icon: CodeXml },
    { ...t.operation, icon: SquareCheckBig },
  ] satisfies { title: string; description: string; icon: LucideIcon }[];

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

      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-card bg-surface p-6 shadow-card"
          >
            <div className="flex items-center gap-3">
              {/* El número es decorativo: el orden ya lo da el `<ol>`. */}
              <span
                aria-hidden
                className="text-h1 leading-none font-semibold text-highlight/30"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="flex size-12 items-center justify-center rounded-panel bg-tint-blue-bg text-tint-blue-fg">
                <step.icon aria-hidden className="size-6" />
              </span>
            </div>

            <h3 className="mt-5 text-body font-semibold text-brand">
              {step.title}
            </h3>
            <p className="mt-3 text-body text-ink-subtle">{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
