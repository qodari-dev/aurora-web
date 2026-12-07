import { cn } from "@/lib/utils";

/**
 * El motivo de píxeles de la marca: una escalera de 4×5 que va de apagado a
 * turquesa pleno. Es decoración pura (`aria-hidden`), y la rampa de color la
 * fija el tema de la sección.
 */

/** Cada celda, de arriba abajo: nivel de la rampa o `null` si va vacía. */
const cells: (keyof typeof ramp | null)[] = [
  "p05", null, null, null,
  "p20", "p20", null, null,
  "p40", "p60", "p40", null,
  "on", "on", "on", "on",
  "on", "on", "on", null,
];

const ramp = {
  p05: "bg-pixel-05",
  p20: "bg-pixel-20",
  p40: "bg-pixel-40",
  p60: "bg-pixel-60",
  on: "bg-turquoise",
} as const;

export function PixelMotif({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("grid grid-cols-4 gap-1", className)}
      style={{ gridAutoRows: "12px" }}
    >
      {cells.map((cell, index) => (
        <span
          key={index}
          className={cn("block size-3 rounded-pixel", cell && ramp[cell])}
        />
      ))}
    </div>
  );
}
