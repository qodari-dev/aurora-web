import Link from "next/link";

import { cn } from "@/lib/utils";

/**
 * Botón de la marca: Mortend en caja alta, una sola altura por tamaño y las
 * esquinas a 8px —`radius-s` del sistema de diseño, la medida de botones y
 * campos; no son píldora—. No hay sombra: la jerarquía la dan el relleno y el
 * contorno, no el relieve. El radio va en la base y no en cada variante para
 * que el anillo de foco siga la misma curva también en `quiet`, que no tiene
 * caja.
 */

export type ButtonVariant = "primary" | "outline" | "quiet";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-3 rounded-sm text-center font-display text-label font-bold uppercase transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  /** Acción principal. El turquesa solo se usa aquí y en los acentos. */
  primary: "bg-accent text-on-accent hover:bg-accent/85",
  /** Acción secundaria: mismo peso tipográfico, solo contorno. */
  outline: "border border-ink text-ink hover:border-accent hover:text-accent",
  /** Terciaria, sin caja (enlaces de lista, cerrar menú). */
  quiet: "text-ink hover:text-accent",
};

/* Altura mínima, no fija: una etiqueta larga en móvil parte en dos líneas
   en lugar de desbordar el ancho de la pantalla. */
const sizes: Record<ButtonSize, string> = {
  sm: "min-h-11 px-4 py-2",
  md: "min-h-12 px-6 py-2.5",
  lg: "min-h-13 px-6 py-3 sm:px-7",
};

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

type ButtonAsButton = BaseProps &
  React.ComponentProps<"button"> & { href?: never };

type ButtonAsLink = BaseProps &
  React.ComponentProps<typeof Link> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/**
 * Renderiza `<Link>` cuando recibe `href` y `<button>` en caso contrario,
 * para que estilos y estados vivan en un solo sitio.
 */
export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const linkProps = props as ButtonAsLink;
    /* Los destinos externos abren en pestaña nueva para no sacar al visitante
       de la landing. Va aquí y no en cada uso para que sea consistente.
       `linkProps` se expande después, así que un `target` explícito gana. */
    const isExternal = /^https?:/.test(linkProps.href);

    return (
      <Link
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noreferrer" } : {})}
        {...linkProps}
      />
    );
  }

  const { type = "button", ...buttonProps } = props as ButtonAsButton;
  return <button type={type} className={classes} {...buttonProps} />;
}
