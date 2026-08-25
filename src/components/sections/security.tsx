import { Check } from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";

export async function Security() {
  const { security: t } = await getDictionary();

  return (
    <Section id="seguridad">
      {/* Titular a la izquierda y lista a la derecha: a ancho completo la lista
          quedaba suelta bajo el texto y la sección se leía como dos bloques sin
          relación. Enfrentados, la lista actúa de respaldo del titular. */}
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>

          {/* El resalte va en un `span` de bloque: fuerza el salto tras «y» sin
              depender de dónde caiga el ajuste automático. */}
          <h2 className="mt-5 text-h2 text-brand lg:text-h1">
            {t.titleLead}{" "}
            <span className="block text-highlight">{t.titleHighlight}</span>
          </h2>

          <p className="mt-5 text-body-lg text-ink-body">{t.description}</p>
        </div>

        <ul className="flex flex-col gap-4">
          {t.items.map((item) => (
            <li key={item} className="flex items-center gap-3">
              <Check
                aria-hidden
                className="size-5 shrink-0 text-tint-teal-fg"
                strokeWidth={2.5}
              />
              {/* `ink-body` y no `ink-subtle`: este último está definido para
                  labels y captions y sobre blanco se queda en 3.07:1, por
                  debajo del 4.5:1 de AA. Aquí la lista es contenido principal. */}
              <span className="text-body text-ink-body">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
