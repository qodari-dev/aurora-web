import { ModuleShowcase, type ModuleCard } from "@/components/sections/modules/module-showcase";
import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import {
  defaultModule,
  moduleGroups,
  modulePoster,
  moduleVideo,
  modules,
} from "@/config/modules";
import { anchors } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * «Una plataforma modular»: los once módulos y el video del módulo elegido
 * (variante B del diseño: la lista arriba y el video a todo el ancho).
 *
 * El servidor arma las tarjetas —texto traducido + rutas de los archivos— y
 * el cliente solo se ocupa de cuál está seleccionada.
 */
export async function Modules({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.modules;

  const cards: ModuleCard[] = modules.map((module) => {
    const item = t.items[module.id];
    const clipCopy = "clips" in item ? item.clips : undefined;

    return {
      id: module.id,
      group: module.group,
      duration: module.duration,
      label: item.label,
      name: item.name,
      tag: item.tag,
      clips: (module.videos ?? [module.id]).map((file, index) => {
        const clip = clipCopy?.[index];
        const title = clip ? `${item.label}: ${clip.label}` : item.label;

        return {
          label: clip?.label ?? item.label,
          copy: clip?.copy ?? item.copy,
          video: moduleVideo(file, locale),
          poster: modulePoster(file, locale),
          posterAlt: t.posterAlt.replace("{module}", title),
          playAriaLabel: dict.video.playModuleAria
            .replace("{module}", title)
            .replace("{duration}", module.duration),
        };
      }),
    };
  });

  return (
    <Section id={anchors.modules.slice(1)}>
      <SectionRule labels={t.rule} accentFirst />

      <div className="flex flex-wrap items-end justify-between gap-8 lg:gap-12">
        <Titular
          className="basis-[36rem]"
          intro={t.intro}
          protagonist={t.protagonist}
          complement={t.complement}
        />
        <p className="max-w-md flex-1 basis-80 text-lead">{t.lead}</p>
      </div>

      <ModuleShowcase
        cards={cards}
        initial={defaultModule}
        groups={moduleGroups.map((key) => ({ key, label: dict.nav[key] }))}
        labels={{
          list: t.listLabel,
          clips: t.clipsLabel,
          next: t.next,
          play: dict.video.playFull,
          sound: dict.video.listen,
          cardIntro: t.cardIntro,
        }}
      />
    </Section>
  );
}
