import {
  ArrowLeftRight,
  BarChart3,
  History,
  LayoutGrid,
  Lock,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors, headerCta } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

/**
 * Seguridad e implementación en una sola banda clara (variante B del diseño):
 * primero qué controla el cliente, después cómo lo ponemos en marcha. Van
 * juntas porque responden a la misma pregunta de un comité de compras.
 *
 * El orden de los iconos sigue al de `security.items` en el diccionario.
 */
const securityIcons = [
  Users,
  History,
  ArrowLeftRight,
  Lock,
  LayoutGrid,
  BarChart3,
];

export async function Security({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.security;
  const impl = dict.implementation;

  return (
    <Section
      theme="lienzo"
      id={anchors.security.slice(1)}
      containerClassName="gap-20 lg:gap-24"
    >
      <div className="flex flex-col gap-10">
        <SectionRule labels={t.rule} />

        <div className="flex flex-wrap items-end justify-between gap-8 lg:gap-12">
          <Titular
            className="basis-[34rem]"
            intro={t.intro}
            protagonist={t.protagonist}
            complement={t.complement}
          />
          <p className="max-w-md flex-1 basis-80 text-lead">{t.lead}</p>
        </div>

        {/* 12px, `radius-m`, con `overflow-hidden` para que las celdas, que
            llegan a sangre, se recorten en las cuatro esquinas. Los
            separadores de 1px que pinta el fondo a través del `gap` siguen
            rectos. */}
        <ul className="grid gap-px overflow-hidden rounded-md border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-3">
          {t.items.map((item, index) => {
            const Icon = securityIcons[index];

            return (
              <li
                key={item.title}
                className="flex min-h-48 flex-col gap-4 bg-surface p-7"
              >
                <div className="flex items-start justify-between">
                  <Icon aria-hidden className="size-8 stroke-[1.5]" />
                  <span className="font-display text-label font-bold">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-h4 font-semibold">{item.title}</h3>
                <p className="text-body-sm">{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-col gap-10" id="implementacion">
        <SectionRule labels={impl.rule} />

        <div className="flex flex-wrap items-end justify-between gap-8 lg:gap-12">
          <Titular
            className="basis-[34rem]"
            intro={impl.intro}
            protagonist={impl.protagonist}
            complement={impl.complement}
          />
          <p className="max-w-md flex-1 basis-80 text-lead">{impl.lead}</p>
        </div>

        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {impl.steps.map((step, index) => (
            <li
              key={step.title}
              className="flex flex-col gap-3 border-t-2 border-accent pt-5"
            >
              <span className="font-display text-h3 font-bold">
                {String(index + 1).padStart(2, "0")}.
              </span>
              <h3 className="text-h4 font-semibold">{step.title}</h3>
              <p className="text-body-sm">{step.body}</p>
            </li>
          ))}
        </ol>

        {/* Cierre de la banda: el único CTA entre el hero y el pie. */}
        <div
          data-theme="universo"
          className="flex flex-wrap items-center justify-between gap-6 rounded-md bg-surface p-6 text-ink sm:p-10 lg:px-12"
        >
          <div className="flex flex-col gap-2">
            <p className="font-display text-h3 uppercase">
              {impl.banner.title}
            </p>
            <p className="text-body text-ink-muted">{impl.banner.body}</p>
          </div>

          <Button href={localizedHref(locale, headerCta.href)} size="lg">
            {impl.banner.cta}
          </Button>
        </div>
      </div>
    </Section>
  );
}
