import { Prose } from "@/components/ui/prose";
import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import type {
  LegalBlock,
  LegalDocument as LegalDocumentData,
} from "@/content/legal/types";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type LegalDocumentProps = {
  doc: LegalDocumentData;
  locale: Locale;
};

/** Ancla de una sección. El número es la referencia de un texto legal. */
const anchorOf = (index: number) => `s-${index + 1}`;

/**
 * Renderiza un documento legal. Las secciones y subsecciones se numeran solas
 * (`1.`, `2.`, `2.1.`), así que el contenido no arrastra numeración: reordenar
 * o insertar una sección no obliga a renumerar el resto a mano.
 */
export async function LegalDocument({ doc, locale }: LegalDocumentProps) {
  const dict = await getDictionary();
  const t = dict.legal;

  /* `updatedAt` es una fecha de calendario, no un instante. `new Date("…")`
     la interpreta como medianoche UTC, así que sin fijar `timeZone` se
     mostraría el día anterior en cualquier huso al oeste de Greenwich. */
  const updated = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(doc.updatedAt));

  return (
    /* `pt-header`: el header es fijo y estas páginas no tienen hero debajo
       del que pasar, así que se apartan ellas mismas.

       Todo el documento va dentro de un único hijo del `Container`, y no
       suelto: el contenedor separa a sus hijos con `gap-12 lg:gap-14`, de
       modo que cada bloque de primer nivel se llevaba 56px extra encima del
       margen que ya tenía. Con un solo hijo el `gap` no tiene nada que
       separar y el ritmo lo fijan los márgenes de aquí.

       El bloque es más ancho que el texto a propósito: el titular, la fecha y
       el índice son rótulos y listas, no prosa, y leerlos en dos columnas de
       385px va mejor que estrecharlos a la medida de lectura. El texto largo
       sí se queda en la suya, la que fija `Prose`. */
    <Section spacing="none" className="pt-header">
      <div className="flex max-w-[52rem] flex-col pt-10 pb-24 font-corporate lg:pt-14 lg:pb-28">
        <SectionRule labels={t.rule} accentFirst />

        {/* El espacio de Mortend mide 0,375 em, medio em de más: en un rótulo
            de 40px abre un hueco entre palabras que se lee como un error. */}
        <h1 className="mt-8 font-display text-h2 uppercase [word-spacing:-0.1em]">
          {doc.title}
        </h1>

        <p className="mt-4 text-label uppercase text-ink-muted">
          {t.updated}{" "}
          <time dateTime={doc.updatedAt} className="text-ink">
            {updated}
          </time>
        </p>

        {/* Índice: son casi treinta secciones numeradas y doce mil píxeles de
            alto. Sin él, consultar una cláusula concreta es rodar a ciegas. */}
        <nav aria-label={t.contents} className="mt-12 border-y border-hairline py-7">
          <p className="text-caption uppercase text-ink-muted">
            <span aria-hidden className="text-accent">
              /
            </span>{" "}
            {t.contents}
          </p>

          {/* Columnas CSS y no rejilla: un índice numerado se lee hacia abajo
              —1 a 11 a la izquierda, 12 a 21 a la derecha—, y una rejilla lo
              reparte en zigzag, 1 y 2 en la misma fila. Además se acomoda
              solo a los 28 apartados de términos o a los 21 de privacidad. */}
          <ol className="mt-5 gap-x-10 sm:columns-2">
            {doc.sections.map((section, index) => (
              <li key={section.title} className="mt-2.5 break-inside-avoid first:mt-0">
                <a
                  href={`#${anchorOf(index)}`}
                  className="flex gap-3 text-body-sm text-ink-muted transition-colors hover:text-accent"
                >
                  <span className="w-5 shrink-0 text-accent">{index + 1}.</span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <Prose className="mt-10">
          {doc.intro?.map((block, index) => (
            <Block key={index} block={block} />
          ))}

          {doc.sections.map((section, index) => {
            /* Contador propio por sección: solo avanza con los subtítulos. */
            let subsection = 0;

            return (
              /* `scroll-mt`: el header es fijo, y sin este margen el salto
                 desde el índice deja el titular debajo de él. */
              <section
                key={section.title}
                id={anchorOf(index)}
                className="scroll-mt-28"
              >
                <h2>
                  {index + 1}. {section.title}
                </h2>
                {section.content.map((block, blockIndex) => {
                  const number =
                    typeof block === "object" && !Array.isArray(block)
                      ? `${index + 1}.${++subsection}`
                      : undefined;

                  return (
                    <Block key={blockIndex} block={block} number={number} />
                  );
                })}
              </section>
            );
          })}
        </Prose>
      </div>
    </Section>
  );
}

function Block({ block, number }: { block: LegalBlock; number?: string }) {
  if (Array.isArray(block)) {
    return (
      <ul>
        {block.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }

  if (typeof block === "object") {
    return (
      <h3>
        {number}. {block.subtitle}
      </h3>
    );
  }

  return <p>{block}</p>;
}
