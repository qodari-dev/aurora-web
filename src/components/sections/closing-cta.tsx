import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { WhatsappIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { headerCta, whatsappHref } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

type ClosingCtaProps = {
  locale: Locale;
};

/** Banda de cierre antes del footer. */
export async function ClosingCta({ locale }: ClosingCtaProps) {
  const { closingCta: t } = await getDictionary();

  return (
    <Section
      id="cta"
      spacing="none"
      className="bg-surface-alt py-16 text-center lg:py-20"
    >
      <span className="mx-auto flex size-16 items-center justify-center rounded-card bg-surface shadow-card">
        <Image
          src="/logo.png"
          alt=""
          aria-hidden
          width={114}
          height={114}
          sizes="40px"
          className="size-10"
        />
      </span>

      <h2 className="mt-8 text-h2 text-brand lg:text-h1">
        {t.titleLead}{" "}
        <span className="block text-highlight">{t.titleHighlight}</span>
      </h2>

      <p className="mx-auto mt-5 max-w-2xl text-body-lg text-ink-body">
        {t.description}
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button href={localizedHref(locale, headerCta.href)} size="lg">
          {t.cta}
          <ArrowRight aria-hidden className="size-5" />
        </Button>

        <Button href={whatsappHref} variant="secondary" size="lg">
          <WhatsappIcon className="size-5" />
          {t.whatsappCta}
        </Button>
      </div>
    </Section>
  );
}
