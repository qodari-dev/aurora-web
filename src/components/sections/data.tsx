import {
  CodeBlock,
  Comment,
  Fn,
  Keyword,
  Prop,
  Str,
} from "@/components/ui/code-block";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";
import { getDictionary } from "@/i18n/dictionaries";

export async function Data() {
  const { data: t } = await getDictionary();

  return (
    <Section id="datos">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>{t.eyebrow}</Eyebrow>

          {/* El resalte va en un `span` de bloque: fuerza el salto tras la coma
              y deja que el resto fluya en la columna, como en el diseño. */}
          <h2 className="mt-5 text-h2 text-brand lg:text-h1">
            {t.titleLead}{" "}
            <span className="block text-highlight">{t.titleHighlight}</span>
          </h2>

          <p className="mt-6 text-body-lg text-ink-body">{t.description}</p>
          <p className="mt-5 text-body-lg text-ink-body">{t.description2}</p>
        </div>

        <CodeBlock filename="aurora-api.js" label={t.codeLabel}>
          <Keyword>import</Keyword> AuroraResponse <Keyword>from</Keyword>{" "}
          <Str>&quot;@aurora/core&quot;</Str>;{"\n"}
          <Keyword>const</Keyword> agent = <Fn>AuroraAgent</Fn>({"{"}
          {"\n"}
          {"    "}
          <Prop>knowledge</Prop>: <Str>&quot;ReglamentoDocumento&quot;</Str>,
          {"\n"}
          {"    "}
          <Prop>channel</Prop>: <Str>&quot;WhatsApp&quot;</Str>,{"\n"}
          {"    "}
          <Prop>fallback</Prop>: <Str>&quot;human_agent&quot;</Str>,{"\n"}
          {"}"});{"\n"}
          <Keyword>await</Keyword> agent.<Fn>deploy</Fn>();{"\n"}
          <Comment>{`// ✓ ${t.codeComment}`}</Comment>
        </CodeBlock>
      </div>
    </Section>
  );
}
