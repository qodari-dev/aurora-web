import { ChartSpline, MessageSquare, Sun } from "lucide-react";

import {
  CustomerServicePanel,
  MarketingPanel,
  OperationsPanel,
} from "@/components/sections/modules/panels";
import {
  ModuleTabs,
  type ModuleTab,
} from "@/components/sections/modules/module-tabs";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { headerCta, moduleTabs } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

type ModulesProps = {
  locale: Locale;
};

/**
 * «Módulos de Aurora»: reúne bajo pestañas lo que antes eran tres secciones
 * separadas (atención al cliente, operaciones y marketing).
 *
 * Las anclas salen de `moduleTabs` para que las pestañas y los enlaces que
 * apuntan a ellas desde el footer no puedan desincronizarse.
 */
export async function Modules({ locale }: ModulesProps) {
  const dict = await getDictionary();
  const t = dict.modules;

  const iconClass = "size-5 shrink-0";
  const icons = [
    <MessageSquare key="cs" aria-hidden className={iconClass} />,
    <Sun key="ops" aria-hidden className={iconClass} />,
    <ChartSpline key="mkt" aria-hidden className={iconClass} />,
  ];

  const tabs: ModuleTab[] = [
    t.tabCustomerService,
    t.tabOperations,
    t.tabMarketing,
  ].map((label, index) => ({
    label,
    anchor: moduleTabs[index].href.replace("#", ""),
    icon: icons[index],
  }));

  return (
    <Section id="modulos">
      <Eyebrow>{t.eyebrow}</Eyebrow>

      <h2 className="mt-5 text-h2 text-brand lg:text-h1">
        {t.titleLead}{" "}
        <span className="block text-highlight">{t.titleHighlight}</span>
      </h2>

      <p className="mt-6 text-body-lg text-ink-body">{t.description}</p>

      <ModuleTabs
        className="mt-12 lg:mt-16"
        tabs={tabs}
        panels={[
          <CustomerServicePanel key="customer-service" />,
          <OperationsPanel key="operations" />,
          <MarketingPanel key="marketing" />,
        ]}
      />

      <Button
        href={localizedHref(locale, headerCta.href)}
        size="lg"
        className="mt-12"
      >
        {t.cta}
      </Button>
    </Section>
  );
}
