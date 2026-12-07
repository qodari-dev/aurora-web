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
import { getDictionary } from "@/i18n/dictionaries";

/**
 * «Una plataforma modular»: las once pastillas y el video del módulo elegido
 * (variante B del diseño: la lista arriba y el video a todo el ancho).
 *
 * El servidor arma las tarjetas —texto traducido + rutas de los archivos— y
 * el cliente solo se ocupa de cuál está seleccionada.
 */
export async function Modules() {
  const dict = await getDictionary();
  const t = dict.modules;

  const cards: ModuleCard[] = modules.map((module) => {
    const copy = t.items[module.id];

    return {
      ...module,
      ...copy,
      video: moduleVideo(module.id),
      poster: modulePoster(module.id),
      posterAlt: t.posterAlt.replace("{module}", copy.label),
      playAriaLabel: dict.video.playModuleAria
        .replace("{module}", copy.label)
        .replace("{duration}", module.duration),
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
          next: t.next,
          play: dict.video.playFull,
          cardIntro: t.cardIntro,
        }}
      />
    </Section>
  );
}
