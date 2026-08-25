import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { headerCta, howItWorksHref } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

type CustomerServiceProps = {
  locale: Locale;
};

export async function CustomerService({ locale }: CustomerServiceProps) {
  const { customerService: t } = await getDictionary();

  return (
    <Section
      id="servicio-al-cliente"
      background={
        <Image
          src="/hero/bg.png"
          alt=""
          aria-hidden
          fill
          priority
          /* `sizes` deliberadamente por debajo del tamaño real: la imagen es un
             degradado difuso, así que se sirve a menor resolución sin que se
             note. Con `100vw` el navegador pedía 3840px = 542 KB; así son ~122 KB. */
          sizes="40vw"
          className="-z-10 object-cover"
        />
      }
    >
      {/* Titular + descripción. Es el `h1` de la página: el titular principal
          de la landing, y hasta ahora no había ninguno. */}
      {/* La columna del titular es más ancha que la de la descripción: a 48px
          necesita ~700px para partir en dos líneas como el diseño. */}
      <div className="grid gap-6 lg:grid-cols-[1.8fr_1fr] lg:gap-10">
        <div>
          <h1 className="text-h2 text-brand lg:text-h1">{t.title}</h1>
          <p className="mt-4 text-body-lg text-ink-body">{t.subtitle}</p>
        </div>
        <p className="text-body-lg text-ink-body lg:pt-2">{t.description}</p>
      </div>

      {/* Cards */}
      {/* Las imágenes van casi a sangre (padding de la card) y el bloque de
          texto lleva un sangrado extra, como en el diseño. */}
      <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-3">
        <Card className="flex flex-col p-4 lg:col-span-2">
          {/* La imagen ya trae borde y sombra propios */}
          <Image
            src={t.panel.image}
            alt={t.panel.imageAlt}
            width={2235}
            height={1400}
            sizes="(min-width: 1024px) 760px, 100vw"
            className="h-auto w-full"
          />
          <div className="mt-8 px-2 pb-2 lg:px-6">
            <CardTitle>{t.panel.title}</CardTitle>
            <CardDescription className="mt-3">
              {t.panel.description}
            </CardDescription>
          </div>
        </Card>

        <Card variant="outlined" className="flex flex-col p-4 bg-transparent">
          <div className="flex flex-1 items-center justify-center py-6">
            <Image
              src={t.control.image}
              alt={t.control.imageAlt}
              width={984}
              height={1236}
              sizes="(min-width: 1024px) 350px, 80vw"
              className="h-auto w-full max-w-sm"
            />
          </div>
          <div className="mt-8 px-2 pb-2 lg:px-6">
            <CardTitle>{t.control.title}</CardTitle>
            <CardDescription className="mt-3">
              {t.control.description}
            </CardDescription>
          </div>
        </Card>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-4">
        <Button href={localizedHref(locale, headerCta.href)} size="lg">
          {t.cta}
        </Button>
        <Button
          href={localizedHref(locale, howItWorksHref)}
          variant="secondary"
          size="lg"
        >
          {t.secondaryCta}
        </Button>
      </div>
    </Section>
  );
}
