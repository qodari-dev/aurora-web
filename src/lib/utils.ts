import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge no lee `globals.css`, así que hay que declararle los tokens
 * propios. Sin esto no distingue grupos y descarta clases válidas — p. ej.
 * leería `text-label` (tamaño) como color y anularía `text-ink-muted`.
 *
 * Al añadir un token nuevo en `@theme`, añadirlo también aquí.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      // Tamaños de fuente (`--text-*`)
      text: [
        "display",
        "h1",
        "h2",
        "h3",
        "h4",
        "intro",
        "complement",
        "numeral",
        "lead",
        "body",
        "body-sm",
        "label",
        "caption",
      ],
      // Colores (`--color-*`)
      color: [
        "turquoise",
        "night",
        "platinum",
        "grey",
        "surface",
        "ink",
        "ink-muted",
        "accent",
        "on-accent",
        "hairline",
        "rule",
        "pixel-05",
        "pixel-20",
        "pixel-40",
        "pixel-60",
      ],
      font: ["display", "support", "corporate", "sans"],
      // Anchos de contenedor (`--container-*`). Sin declararlo, `max-w-page`
      // no se reconocía como parte del grupo `max-w` y sobrevivía junto a
      // cualquier `max-w-*` que intentara estrecharlo: ganaba el orden del
      // CSS, no la última clase.
      container: ["page"],
      radius: ["pixel"],
      spacing: ["header", "section"],
    },
  },
});

/**
 * Une clases condicionales y resuelve conflictos de Tailwind
 * (la última utilidad del mismo grupo gana).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
