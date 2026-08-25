import { Check } from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";

export async function Security() {
  const { security: t } = await getDictionary();

  return (
    <Section id="seguridad">
      <Eyebrow>{t.eyebrow}</Eyebrow>

      {/* `max-w` en `em`: mantiene el corte del diseño ("…trazabilidad y /
          operación segura") y escala con el tamaño de fuente. */}
      <h2 className="mt-5 max-w-[11em] text-h2 text-brand lg:text-h1">
        {t.title}
      </h2>

      <p className="mt-5 max-w-xl text-body-lg text-ink-body">
        {t.description}
      </p>

      {/* `grid-flow-col` con 4 filas: en pantalla ancha la lista se lee hacia
          abajo por columnas, como en el diseño, no de izquierda a derecha. */}
      <ul className="mt-12 grid gap-x-16 gap-y-6 lg:mt-16 lg:grid-flow-col lg:grid-rows-4">
        {t.items.map((item) => (
          <li key={item} className="flex items-center gap-3">
            <Check
              aria-hidden
              className="size-5 shrink-0 text-tint-teal-fg"
              strokeWidth={2.5}
            />
            <span className="text-body text-ink-subtle">{item}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
