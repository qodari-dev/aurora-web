import { cn } from "@/lib/utils";

/**
 * El titular de la marca: tres niveles apilados en caja alta.
 *
 *   UNA NUEVA            ← intro, peso ligero, opcionalmente con línea
 *   INTELIGENCIA         ← protagonista, el peso máximo de Mortend
 *   AL SERVICIO DE TU…   ← complemento, en turquesa
 *
 * `size` escala los tres niveles a la vez, con la proporción que marca el
 * manual: un titular de sección lleva intro y complemento grandes, y el
 * rótulo de una pieza (`card`) los lleva como etiqueta, para que el nombre
 * siga siendo lo único que se lee de lejos.
 */

type TitularSize = "display" | "h1" | "h2" | "card";

const sizes: Record<
  TitularSize,
  { intro: string; protagonist: string; complement: string }
> = {
  /** Cierre de página. */
  display: {
    intro: "text-intro",
    protagonist: "text-display",
    complement: "text-complement",
  },
  /** Titular de sección. */
  h1: {
    intro: "text-intro",
    protagonist: "text-h1",
    complement: "text-complement",
  },
  /** Titular de bloque dentro de una sección. */
  h2: {
    intro: "text-intro",
    protagonist: "text-h2",
    complement: "text-complement",
  },
  /** Rótulo de una pieza: el módulo que se está viendo. */
  card: {
    intro: "text-label",
    protagonist: "text-h2",
    complement: "text-label",
  },
};

type TitularProps = {
  intro: React.ReactNode;
  protagonist: React.ReactNode;
  complement?: React.ReactNode;
  size?: TitularSize;
  /** Etiqueta del elemento. Solo debe haber un `h1` por página. */
  as?: "h1" | "h2" | "h3" | "p";
  /** Línea fina que sale de la intro y llega al final del bloque. */
  ruled?: boolean;
  /** Alinea la intro a la derecha, como en «Aurora se adapta a tu / INDUSTRIA». */
  introAlign?: "start" | "end";
  className?: string;
};

export function Titular({
  intro,
  protagonist,
  complement,
  size = "h1",
  as: Tag = "h2",
  ruled = false,
  introAlign = "start",
  className,
}: TitularProps) {
  const scale = sizes[size];

  return (
    <Tag
      className={cn(
        "flex flex-col items-start gap-2 font-display uppercase text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "flex w-full items-center gap-3 font-normal tracking-[0.02em]",
          scale.intro,
          introAlign === "end" && "justify-end",
        )}
      >
        {intro}
        {ruled && <span aria-hidden className="h-px flex-1 bg-ink-muted" />}
      </span>

      <span className={cn("font-extrabold", scale.protagonist)}>
        {protagonist}
      </span>

      {complement && (
        <span
          className={cn(
            "font-bold tracking-[0.02em] text-accent",
            scale.complement,
          )}
        >
          {complement}
        </span>
      )}
    </Tag>
  );
}
