import { ArrowRight } from "lucide-react";

import { NavLink } from "@/components/ui/nav-link";
import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { VideoPlayer } from "@/components/ui/video-player";
import { overviewVideo } from "@/config/modules";
import { anchors } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * El video principal: 44 segundos con un día completo de operación, la línea
 * de horas que lo resume y las cuatro cifras de la plataforma.
 */
export async function Overview({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.overview;
  const video = overviewVideo(locale);

  return (
    <Section id={anchors.overview.slice(1)}>
      <SectionRule labels={t.rule} accentFirst />

      <div className="flex flex-wrap items-start gap-10 lg:gap-12">
        <div className="flex min-w-0 flex-1 basis-96 flex-col gap-7">
          <Titular
            size="h2"
            intro={t.intro}
            protagonist={t.protagonist}
            complement={t.complement}
          />
          <p className="text-body">{t.body}</p>

          <ol className="flex flex-col border-t border-hairline">
            {t.timeline.map((entry) => (
              <li
                key={entry.time}
                className="flex items-baseline gap-4 border-b border-hairline py-3"
              >
                <span className="w-24 shrink-0 font-display text-label text-accent">
                  {entry.time}
                </span>
                <span className="text-label uppercase">{entry.label}</span>
              </li>
            ))}
          </ol>

          {/* El video sigue un día de operación, y un día no da para los doce
              módulos. En vez de rehacerlo con todos —serían dos minutos de
              desfile en lugar de una historia—, la sección dice cuáles no
              salen y manda a verlos. Lo que se demuestra es el panel; los
              módulos son la lista de lo que ese panel hace. */}
          <div className="flex flex-col items-start gap-3 border-t border-hairline pt-6">
            <p className="text-body-sm text-ink-muted">{t.beyond.body}</p>

            <NavLink
              href={anchors.modules}
              className="inline-flex items-center gap-2 text-label uppercase transition-colors hover:text-accent"
            >
              {t.beyond.link}
              <ArrowRight aria-hidden className="size-4 text-accent" />
            </NavLink>
          </div>
        </div>

        {/* `basis` enorme para que el video se quede con el espacio sobrante
            en pantallas anchas y baje entero bajo el texto en móvil. */}
        <VideoPlayer
          className="min-w-0 flex-[999_1_40rem]"
          src={video.src}
          poster={video.poster}
          posterAlt={t.posterAlt}
          duration={video.duration}
          playLabel={dict.video.play}
          playAriaLabel={dict.video.playAria.replace(
            "{duration}",
            video.duration,
          )}
          caption={t.caption}
        />
      </div>

      <dl className="grid border-y border-hairline sm:grid-cols-2 lg:grid-cols-4">
        {t.stats.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-3 py-8 pr-6 ${
              index > 0 ? "border-hairline sm:border-l sm:pl-6" : ""
            }`}
          >
            <dt className="font-display text-h2 font-bold">
              {stat.value}
              {stat.accent && <span className="text-accent">{stat.accent}</span>}
            </dt>
            <dd className="text-body-sm text-ink-muted">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
