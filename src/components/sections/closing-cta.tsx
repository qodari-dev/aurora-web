import { AuroraMark } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { headerCta, whatsappHref } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

/**
 * Cierre de la página. El protagonista se desenfoca letra a letra —el recurso
 * de «transición» del manual de marca— y por eso no usa `<Titular>`: es el
 * único titular con tratamiento propio.
 */
export async function ClosingCta({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.closing;

  /* Cada letra del tramo final pierde nitidez un paso más. */
  const fades = ["opacity-85 blur-[0.6px]", "opacity-60 blur-[1.6px]", "opacity-35 blur-[3px]"];

  return (
    <section data-theme="universo" className="bg-surface text-ink">
      <Container className="flex flex-col gap-8 pt-28 pb-24 lg:pt-32 lg:pb-28">
        <AuroraMark className="h-11 self-start" />

        <div className="flex items-end gap-8">
          <h2 className="flex min-w-0 flex-col items-start gap-3 font-display uppercase">
            <span className="text-intro font-normal tracking-[0.02em]">
              {t.intro}
            </span>
            <span className="text-display font-extrabold">
              {t.protagonistSolid}
              {t.protagonistFade.split("").map((letter, index) => (
                <span
                  key={index}
                  aria-hidden
                  className={`inline-block ${fades[index] ?? fades.at(-1)}`}
                >
                  {letter}
                </span>
              ))}
              <span className="sr-only">{t.protagonistFade}</span>
            </span>
            <span className="text-complement font-bold tracking-[0.02em] text-accent">
              {t.complement}
            </span>
          </h2>

          <span aria-hidden className="mb-4 hidden h-px flex-1 bg-rule lg:block" />
        </div>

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
