import {
  Asterisk,
  Building2,
  ConciergeBell,
  GraduationCap,
  Landmark,
  Store,
  type LucideIcon,
} from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

/** Los tintes rotan por columna, como en el diseño. Son decorativos. */
const tints = [
  "bg-tint-violet-bg text-tint-violet-fg",
  "bg-tint-blue-bg text-tint-blue-fg",
  "bg-tint-teal-bg text-tint-teal-fg",
];

export async function Industries() {
  const { industries: t } = await getDictionary();

  /* TODO: iconos aproximados con lucide; el Figma usa unos propios. */
  const items = [
    { ...t.compensationFunds, icon: Building2 },
    { ...t.health, icon: Asterisk },
    { ...t.financial, icon: Landmark },
    { ...t.retail, icon: Store },
    { ...t.education, icon: GraduationCap },
    { ...t.services, icon: ConciergeBell },
  ] satisfies { title: string; description: string; icon: LucideIcon }[];

  return (
    <Section id="industrias" className="bg-surface-alt">
      <Eyebrow>{t.eyebrow}</Eyebrow>

      {/* `max-w` en `em`: mantiene el corte del diseño ("…se adapta a / tu
          industria") y escala con el tamaño de fuente. */}
      <h2 className="mt-5 max-w-[9.7em] text-h2 text-brand lg:text-h1">
        {t.title}
      </h2>

      <p className="mt-5 max-w-xl text-body-lg text-ink-body">
        {t.description}
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={item.title}
            className="rounded-card bg-surface p-6 shadow-card lg:p-8"
          >
            <div
              className={cn(
                "flex size-14 items-center justify-center rounded-panel",
                tints[index % tints.length],
              )}
            >
              <item.icon aria-hidden className="size-7" />
            </div>
            <h3 className="mt-6 text-h4 text-brand">{item.title}</h3>
            <p className="mt-3 text-body text-ink-subtle">{item.description}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
