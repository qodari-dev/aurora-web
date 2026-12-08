import { Play } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PixelMotif } from "@/components/ui/pixel-motif";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors, headerCta } from "@/config/navigation";
import { heroVideo } from "@/config/modules";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

/**
 * Hero: el titular sobre el video de marca en bucle.
 *
 * El video es decorado, no contenido: va silenciado, en bucle y con
 * `poster`, de modo que la primera pintura no espera a los 4 MB del MP4. El
 * degradado sobre él no es estética: sin un fondo opaco bajo el texto, el
 * contraste cae por debajo de AA en los fotogramas claros.
 *
 * Encuadre: el video es 16:9 y la sección mide 820px de alto, de modo que
 * solo a 1440px —el ancho del diseño— encaja justo. Más ancho que eso,
 * `object-cover` lo amplía hasta cubrir y recorta por arriba y por abajo: a
 * 1920px sobran 260px de alto y la tarjeta del chat, que ocupa el 77% del
 * fotograma, se corta sí o sí por un lado o por el otro.
 *
 * El corte empieza exactamente a 1458px (820 × 16/9): por debajo manda el
 * alto y solo se recorta de los lados, que es inofensivo. Por eso a partir
 * de `2xl` —el primer salto por encima de ese número— el video deja de
 * estirarse al ancho: se fija al alto de la sección (`h-full w-auto`) y se
 * ancla a la derecha. Conserva su proporción, así que no se recorta nada en
 * vertical a ningún ancho, y lo que queda libre a la izquierda es justo
 * donde el degradado ya pinta noche opaca para que se lea el titular.
 *
 * El salto no puede ser antes: a 1024px un video de 1458 anclado a la
 * derecha se le echa encima al titular. Y de paso el video deja de
 * ampliarse más allá de 1458px, que un 1280 estirado a 2560 se ve blando.
 */
export async function Hero({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.hero;

  return (
    <section
      data-theme="universo"
      className="relative isolate flex min-h-[38rem] flex-col overflow-hidden bg-night text-ink lg:min-h-[51.25rem]"
    >
      <video
        role="img"
        aria-label={t.videoAlt}
        src={heroVideo.src}
        poster={heroVideo.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 -z-20 size-full object-cover object-[62%_top] 2xl:left-auto 2xl:w-auto 2xl:max-w-none"
      />
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-night/92 via-night/75 to-night/95 md:bg-gradient-to-r md:from-night md:via-night/70 md:to-transparent"
      />
      {/* Banda oscura bajo el header: el degradado principal corre de
          izquierda a derecha en escritorio y deja el ángulo superior derecho
          del video a plena luz, justo donde cruza el header. Esta se encarga
          de que la banda se apoye siempre en negro, sea cual sea el
          fotograma. */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-night via-night/60 to-transparent"
      />

      {/* 112px bajo el header y 80px abajo: el aire que marca el diseño entre
          la banda del header y el filete de apertura. */}
      <Container className="flex flex-1 flex-col pt-[calc(var(--spacing-header)+5rem)] pb-20 lg:pt-[calc(var(--spacing-header)+7rem)]">
        {/* `my-auto` y no `justify-center`: centrar con flex desborda por
           arriba cuando el texto es más alto que el hueco —en móvil el
           filete se metía debajo del header fijo—. Con márgenes automáticos
           el navegador los resuelve a cero si no sobra espacio, así que el
           contenido nunca sube por encima del padding superior. */}
        <div className="my-auto flex max-w-xl flex-col gap-8">
          <SectionRule labels={t.rule} accentFirst closing={false} />

          <Titular
            as="h1"
            size="h1"
            ruled="intro"
            intro={t.intro}
            protagonist={t.protagonist}
            complement={t.complement}
          />

          <p className="max-w-lg text-lead text-ink">{t.body}</p>

          <div className="flex flex-wrap gap-4">
            <Button href={localizedHref(locale, headerCta.href)} size="lg">
              {t.cta}
            </Button>
            <Button
              href={localizedHref(locale, anchors.overview)}
              variant="outline"
              size="lg"
            >
              <Play aria-hidden className="size-3.5 fill-accent text-accent" />
              {t.secondaryCta}
            </Button>
          </div>

          <p className="text-caption uppercase text-ink-muted">({t.channels})</p>
        </div>
      </Container>

      {/* Solo en escritorio: en móvil el alto del hero lo manda el texto y el
          motivo se le echaría encima. */}
      <PixelMotif className="absolute bottom-10 left-6 hidden lg:left-12 lg:grid" />
    </section>
  );
}
