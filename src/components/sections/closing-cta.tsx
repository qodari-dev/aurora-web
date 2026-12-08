import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { AuroraMark } from "@/components/ui/logo";
import { Titular } from "@/components/ui/titular";
import { headerCta, whatsappHref } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

/**
 * Cierre de la página: el titular grande de la marca con el filete de la
 * portada del manual —arranca pegado a la última palabra y se lleva el ancho
 * que sobra— y las dos acciones de siempre.
 */
export async function ClosingCta({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.closing;

  return (
    <section data-theme="universo" className="bg-surface text-ink">
      <Container className="flex flex-col gap-8 pt-28 pb-24 lg:pt-32 lg:pb-28">
        <AuroraMark className="h-11 self-start" />

        <Titular
          size="display"
          ruled="complement"
          intro={t.intro}
          protagonist={t.protagonist}
          complement={t.complement}
        />

        <p className="max-w-xl text-lead">{t.body}</p>

        <div className="flex flex-wrap gap-4">
          <Button href={localizedHref(locale, headerCta.href)} size="lg">
            {t.cta}
          </Button>
          <Button href={whatsappHref} variant="outline" size="lg">
            {t.secondaryCta}
          </Button>
        </div>
      </Container>
    </section>
  );
}
