import { Plus } from "lucide-react";

import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * Preguntas frecuentes.
 *
 * El acordeón usa `<details>`/`<summary>` nativos: se abre y cierra sin
 * JavaScript, es accesible por defecto y el buscador del navegador encuentra
 * el texto aunque la respuesta esté plegada.
 *
 * Emite además datos estructurados `FAQPage`, que es lo que Google necesita
 * para mostrar las preguntas como resultado enriquecido.
 */
export async function Faq() {
  const { faq: t } = await getDictionary();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: t.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <Section id="preguntas">
      {/* `<` en vez de `<`: evita que una respuesta con HTML pueda cerrar
          la etiqueta `script` e inyectar marcado. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-16">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>

          <h2 className="mt-5 text-h2 text-brand lg:text-h1">
            {t.titleLead}{" "}
            <span className="block text-highlight">{t.titleHighlight}</span>
          </h2>

          <p className="mt-5 text-body-lg text-ink-body">{t.description}</p>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {t.items.map((item) => (
            <details key={item.question} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-body font-semibold text-brand">
                {item.question}
                <Plus
                  aria-hidden
                  className="mt-0.5 size-5 shrink-0 text-ink-subtle transition-transform duration-200 group-open:rotate-45"
                />
              </summary>
              <p className="pr-9 pb-5 text-body text-ink-subtle">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
