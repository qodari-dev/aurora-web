import Image from "next/image";

import { Section } from "@/components/ui/section";
import { SectionRule } from "@/components/ui/section-rule";
import { Titular } from "@/components/ui/titular";
import { anchors } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/**
 * La plataforma por dentro: integración con los sistemas del cliente y
 * analítica de la operación. Dos bloques espejados, cada uno con una captura
 * real del producto (fotogramas del video de Atención, para que el sitio y
 * los videos hablen el mismo idioma visual).
 */
export async function Platform({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const { integration, analytics } = dict.platform;

  return (
    <Section
      theme="lienzo"
      id={anchors.platform.slice(1)}
      containerClassName="gap-20 lg:gap-24"
    >
      <div className="flex flex-wrap items-center gap-10 lg:gap-14">
        <div className="flex min-w-0 flex-1 basis-[28rem] flex-col gap-8">
          <SectionRule labels={integration.rule} closing={false} />

          <Titular
            intro={integration.intro}
            protagonist={integration.protagonist}
            complement={integration.complement}
          />

          <p className="text-lead">{integration.body}</p>

          {/* Las seis etiquetas iban en una sola fila y mezclaban dos cosas
              distintas: de dónde lee Aurora y por dónde habla. Separadas y
              con título, la fila deja de ser relleno y responde a la pregunta
              que de verdad se hace quien lee: «¿se conecta con lo mío?». */}
          <div className="flex flex-col gap-6">
            {[integration.sources, integration.channels].map((block) => (
              <div key={block.label} className="flex flex-col gap-3">
                <p className="text-caption uppercase text-ink-muted">
                  <span aria-hidden className="text-accent">
                    /
                  </span>{" "}
                  {block.label}
                </p>

                <ul className="flex flex-wrap gap-2">
                  {block.items.map((item) => (
                    <li
                      key={item}
                      /* 4px, `radius-xs`: la pieza más pequeña de la escala
                         son estas etiquetas (CRM, ERP, WhatsApp…). */
                      className="rounded-xs border border-ink px-3.5 py-2.5 text-label uppercase"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="border-l-2 border-rule pl-4 text-body-sm">
              {integration.note}
            </p>
          </div>
        </div>

        {/* 16px, `radius-l`, el mismo radio que el marco de video: las dos
            capturas de producto son piezas de ese tamaño. El `overflow-hidden`
            es lo que recorta la imagen, que llega a sangre contra el borde
            superior del bloque. */}
        <figure className="m-0 flex min-w-0 flex-1 basis-[30rem] flex-col overflow-hidden rounded-lg bg-night">
          <Image
            src={`/product/${locale}/datos-en-vivo.webp`}
            alt={integration.imageAlt}
            width={780}
            height={720}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="px-6 pb-5 text-caption uppercase text-grey">
            ({integration.caption})
          </figcaption>
        </figure>
      </div>

      {/* `wrap-reverse`: en escritorio la captura va a la izquierda, pero al
          apilar en móvil el texto debe quedar primero. */}
      <div className="flex flex-wrap-reverse items-center gap-10 lg:gap-14">
        <figure className="m-0 flex min-w-0 flex-1 basis-[30rem] flex-col overflow-hidden rounded-lg bg-night">
          <Image
            src={`/product/${locale}/mide-y-mejora.webp`}
            alt={analytics.imageAlt}
            width={780}
            height={720}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="h-auto w-full"
          />
          <figcaption className="px-6 pb-5 text-caption uppercase text-grey">
            ({analytics.caption})
          </figcaption>
        </figure>

        <div className="flex min-w-0 flex-1 basis-[28rem] flex-col gap-8">
          <SectionRule labels={analytics.rule} closing={false} />

          <Titular
            intro={analytics.intro}
            protagonist={analytics.protagonist}
            complement={analytics.complement}
          />

          <ol className="grid gap-7 sm:grid-cols-2">
            {analytics.items.map((item, index) => (
              <li
                key={item.title}
                className="flex flex-col gap-2 border-t border-ink pt-4"
              >
                <h3 className="text-label font-semibold uppercase">
                  {String(index + 1).padStart(2, "0")}. {item.title}
                </h3>
                <p className="text-body-sm">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
