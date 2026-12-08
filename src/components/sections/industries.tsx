import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors } from "@/config/navigation";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Industrias: una rejilla de seis con la primera en turquesa pleno, el sector
 * donde Aurora ya opera. El `gap` de 1px sobre fondo `hairline` dibuja la
 * cuadrícula sin bordes dobles.
 */
export async function Industries() {
  const dict = await getDictionary();
  const t = dict.industries;

  return (
    <Section id={anchors.industries.slice(1)}>
      <SectionRule labels={t.rule} accentFirst />

      <div className="flex flex-wrap items-end justify-between gap-8 lg:gap-12">
        <Titular
          /* `max-w` y no `basis`: con un ancho fijo la intro se alineaba a
             544px, 139px más allá de «Industria», y se leía torcida. */
          className="max-w-[34rem]"
          introAlign="end"
          intro={t.intro}
          protagonist={t.protagonist}
          complement={t.complement}
        />
        <p className="max-w-md flex-1 basis-80 text-lead">{t.lead}</p>
      </div>

      {/* 12px, `radius-m`, con `overflow-hidden` para que las celdas, que
          llegan a sangre, se recorten en las cuatro esquinas. Los
          separadores de 1px que pinta el fondo a través del `gap` siguen
          rectos. */}
      <ul className="grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
        {t.items.map((item, index) => {
          const isFeatured = index === 0;

          return (
            <li
              key={item.title}
              className={`flex min-h-44 flex-col gap-3.5 p-8 ${
                isFeatured ? "bg-accent text-on-accent" : "bg-surface"
              }`}
            >
              <span
                className={`font-display text-h3 ${isFeatured ? "font-bold" : "text-accent"}`}
              >
                {String(index + 1).padStart(2, "0")}.
              </span>
              <h3 className="text-h4 font-semibold">{item.title}</h3>
              <p
                className={`text-body-sm ${isFeatured ? "" : "text-ink-muted"}`}
              >
                {item.body}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
