import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/**
 * Los dos fondos de la marca. La página los alterna banda a banda; el tema
 * redefine `surface`, `ink` y `hairline` para todo lo que haya dentro
 * (ver `globals.css`), así que los hijos usan siempre las mismas utilidades.
 */
export type Theme = "universo" | "lienzo";

export type SectionSpacing = "default" | "none";

const spacings: Record<SectionSpacing, string> = {
  default: "py-20 lg:py-section",
  /** Para secciones que aportan su propio espaciado (hero, cierre). */
  none: "",
};

type SectionProps = React.ComponentProps<"section"> & {
  theme?: Theme;
  spacing?: SectionSpacing;
  /** Clases para el `<Container>` interno (ancho máximo, separación). */
  containerClassName?: string;
};

/**
 * Ritmo vertical, fondo y ancho de página de cada sección de la landing.
 *
 * El espaciado se controla con `spacing`, no con `className`: al usar
 * variantes responsive (`lg:py-*`) una clase suelta no siempre gana el
 * conflicto.
 */
export function Section({
  theme = "universo",
  spacing = "default",
  className,
  containerClassName,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      data-theme={theme}
      className={cn("bg-surface text-ink", spacings[spacing], className)}
      {...props}
    >
      <Container className={cn("flex flex-col gap-12 lg:gap-14", containerClassName)}>
        {children}
      </Container>
    </section>
  );
}
