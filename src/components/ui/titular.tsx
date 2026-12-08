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
  /**
   * Línea fina que sale de una de las líneas del titular y llega al final del
   * bloque. `intro` es la del manual de componentes; `complement` la de la
   * portada del manual —«VISUAL ────»—, donde el filete arranca pegado a la
   * última palabra y se lleva todo el ancho que sobra.
   */
  ruled?: "intro" | "complement";
  /**
   * Alinea la intro a la derecha, como en «Aurora se adapta a tu /
   * INDUSTRIA». El bloque se encoge a su línea más larga para que ese borde
   * derecho exista: si no, la intro se alinea con el ancho que le toque en la
   * rejilla y queda flotando a la derecha de todo, sin nada debajo.
   */
  introAlign?: "start" | "end";
  className?: string;
};

export function Titular({
  intro,
  protagonist,
  complement,
  size = "h1",
  as: Tag = "h2",
  ruled,
  introAlign = "start",
  className,
}: TitularProps) {
  const scale = sizes[size];

  /* `self-stretch` y no `w-full`, igual que en el manual: estirarse en el eje
     cruzado da el mismo ancho, pero no entra en el cálculo de `w-fit` del
     bloque que lo envuelve cuando la intro va a la derecha. */
  const head = (
    <>
      <span
        className={cn(
          "flex items-center gap-3 self-stretch font-normal tracking-[0.02em]",
          scale.intro,
          introAlign === "end" && "justify-end",
        )}
      >
        {intro}
        {ruled === "intro" && (
          /* Turquesa y no el gris del manual de componentes: el único titular
             con filete en la intro es el del hero, y allí el filete va sobre
             el video. En gris desaparecía. */
          <span aria-hidden className="h-px flex-1 bg-rule" />
        )}
      </span>

      {/* `break-words`: red de seguridad para una palabra que no quepa ni al
          cuerpo más pequeño. Parte fea, pero menos que una barra de scroll
          horizontal en toda la página. */}
      <span className={cn("font-extrabold break-words", scale.protagonist)}>
        {protagonist}
      </span>
    </>
  );

  return (
    <Tag
      className={cn(
        "flex flex-col items-start gap-2 font-display uppercase text-ink",
        className,
      )}
    >
      {/* Con la intro a la derecha, intro y protagonista van en una caja
          aparte que se encoge a la más ancha de las dos. Así «Aurora se
          adapta a tu» termina justo donde termina «Industria» y el remate se
          lee como lo que es. El complemento se queda fuera a propósito: es la
          única línea que parte en dos, y dentro de la caja estiraba el ancho
          hasta el máximo del bloque, que es lo que dejaba la intro flotando
          sin nada debajo. */}
      {introAlign === "end" ? (
        <span className="flex w-fit flex-col gap-2">{head}</span>
      ) : (
        head
      )}

      {complement && (
        <span
          className={cn(
            "font-bold tracking-[0.02em] text-accent",
            scale.complement,
            ruled === "complement" && "flex items-center gap-4 self-stretch",
          )}
        >
          {complement}
          {ruled === "complement" && (
            <span aria-hidden className="h-px flex-1 bg-rule" />
          )}
        </span>
      )}
    </Tag>
  );
}
