import { ArrowRight, Blocks, UserRound, UserRoundCheck } from "lucide-react";
import Image from "next/image";

import { WhatsappIcon } from "@/components/ui/brand-icons";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/utils";

type FlowProps = {
  t: Dictionary["whyAurora"]["flow"];
  /**
   * Nombres de los módulos. Llegan desde fuera, derivados del mismo
   * diccionario que alimenta las pestañas de «Módulos de Aurora», para que el
   * diagrama no pueda quedar desfasado al añadir o renombrar uno.
   */
  modules: string[];
};

/** Enlaza el `<ol>` con su titular visible. Fijo: el diagrama sale una vez. */
const headingId = "recorrido-conversacion";

/**
 * Recorrido de una conversación: cliente → canal → IA con el conocimiento de
 * la empresa → asesor humano o módulo.
 *
 * Es lo único que la landing no contaba: qué ocurre cuando alguien escribe.
 * Va dentro de «Porque Aurora» en vez de como sección propia para no sumar
 * otro titular que repita el mismo mensaje.
 *
 * En pantallas estrechas el flujo se apila y las flechas giran 90°, de modo
 * que la dirección de lectura sigue siendo la del recorrido.
 */
export function ConversationFlow({ t, modules }: FlowProps) {
  return (
    <div className="mt-12 lg:mt-16">
      <h3 id={headingId} className="text-h3 text-brand">
        {t.title}
      </h3>

      {/* La tesis va antes del diagrama, no después: es lo que hay que tener
          en la cabeza al recorrerlo. */}
      <p className="mt-3 max-w-2xl text-body-lg text-ink-body">{t.intro}</p>

      {/* `aria-labelledby` en vez de `aria-label`: el nombre accesible sale del
          titular visible, así no hay dos textos que mantener sincronizados. */}
      <ol
        aria-labelledby={headingId}
        className="mt-8 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center"
      >
        <FlowNode>
          <UserRound aria-hidden className="size-6 text-ink-subtle" />
          <span className="text-body font-medium text-brand">{t.client}</span>
        </FlowNode>

        <Arrow />

        <FlowNode>
          <div className="flex flex-wrap justify-center gap-2">
            <Chip className="bg-tint-teal-bg text-tint-teal-fg">
              <WhatsappIcon className="size-4" />
              WhatsApp
            </Chip>
            <Chip className="bg-tint-blue-bg text-tint-blue-fg">
              {t.channelWeb}
            </Chip>
          </div>
          <span className="text-body font-medium text-brand">{t.channels}</span>
        </FlowNode>

        <Arrow />

        {/* Nodo central en el navy de marca: es el que debe destacar. */}
        <li className="flex flex-1 flex-col items-center gap-2 rounded-card bg-brand p-6 text-center">
          <Image
            src="/logo.png"
            alt=""
            aria-hidden
            width={114}
            height={114}
            sizes="32px"
            className="size-8"
          />
          <span className="text-body font-semibold text-ink-inverse">
            {t.ai}
          </span>
          {/* Dos anclajes distintos: lo que la IA sabe y con qué está
              conectada. Es el argumento central del diagrama. */}
          <span className="mt-1 flex flex-col gap-1.5">
            <Chip className="bg-white/10 text-ink-inverse-muted">
              {t.knowledge}
            </Chip>
            <Chip className="bg-white/10 text-ink-inverse-muted">
              {t.systems}
            </Chip>
          </span>
        </li>

        <Arrow />

        {/* Algo más ancha que el resto: aquí van todos los módulos en fichas,
            y con el ancho de una columna normal se partirían en demasiadas
            líneas. */}
        <li className="flex flex-col gap-3 lg:flex-[1.7]">
          <Outcome icon={<UserRoundCheck aria-hidden className="size-5" />}>
            {t.human}
          </Outcome>

          <div className="rounded-card border border-border bg-surface px-5 py-4">
            <p className="flex items-center gap-3 text-body text-brand">
              <Blocks aria-hidden className="size-5 text-ink-subtle" />
              {t.modules}
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {modules.map((name) => (
                <li key={name}>
                  <Chip className="bg-surface-alt text-ink-body">{name}</Chip>
                </li>
              ))}
            </ul>
          </div>
        </li>
      </ol>
    </div>
  );
}

function FlowNode({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex flex-1 flex-col items-center justify-center gap-3 rounded-card border border-border bg-surface p-6 text-center">
      {children}
    </li>
  );
}

function Chip({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-body-sm font-medium",
        className,
      )}
    >
      {children}
    </span>
  );
}

function Outcome({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <span className="flex items-center gap-3 rounded-card border border-border bg-surface px-5 py-4 text-body text-brand">
      <span className="text-ink-subtle">{icon}</span>
      {children}
    </span>
  );
}

/**
 * Separador entre nodos. Va en un `<li>` porque un `<ol>` solo admite `<li>`
 * como hijo directo, y con `aria-hidden` para que no cuente como un paso más:
 * la secuencia ya la comunica la lista.
 */
function Arrow() {
  return (
    <li aria-hidden className="flex justify-center">
      <ArrowRight className="size-5 shrink-0 rotate-90 text-ink-subtle lg:rotate-0" />
    </li>
  );
}
