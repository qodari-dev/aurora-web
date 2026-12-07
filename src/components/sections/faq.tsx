import { Button } from "@/components/ui/button";
import { FaqList } from "@/components/sections/faq-list";
import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors, whatsappHref } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/** Preguntas frecuentes: el texto lo pone el servidor, el acordeón el cliente. */
export async function Faq() {
  const dict = await getDictionary();
  const t = dict.faq;

  return (
    <Section id={anchors.faq.slice(1)}>
      <SectionRule labels={t.rule} accentFirst />

      <div className="flex flex-wrap items-start gap-12 lg:gap-14">
        <div className="flex min-w-0 flex-1 basis-96 flex-col items-start gap-7">
          <Titular
            size="h2"
            intro={t.intro}
            protagonist={t.protagonist}
            complement={t.complement}
          />
          <p className="text-body">{t.body}</p>
          <Button href={whatsappHref} variant="outline">
            {t.cta}
          </Button>
        </div>

        <FaqList className="min-w-0 flex-[999_1_36rem]" items={t.items} />
      </div>
    </Section>
  );
}
