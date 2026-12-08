import { cn } from "@/lib/utils";

/**
 * El motivo de píxeles de la marca: una escalera de 4×5 que va de apagado a
 * turquesa pleno. Es decoración pura (`aria-hidden`), y la rampa de color la
 * fija el tema de la sección.
 *
 * Sobre la rampa viaja una luz: cada celda encendida lleva un velo turquesa
 * que se enciende y se apaga con un retardo igual al de su diagonal, así el
 * destello sube por la escalera en el mismo sentido en que la rampa pasa de
 * apagado a encendido. No es un GIF a propósito: así no pesa nada, toma el
 * color del tema de cada sección, se ve nítido en cualquier pantalla y se
 * detiene solo cuando el sistema pide menos movimiento.
 */

/** Cada celda, de arriba abajo: nivel de la rampa o `null` si va vacía. */
// prettier-ignore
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

const COLUMNS = 4;

/** Milisegundos entre una diagonal y la siguiente. */
const STEP = 110;

export function PixelMotif({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("grid grid-cols-4 gap-1", className)}
      style={{ gridAutoRows: "12px" }}
    >
      {cells.map((cell, index) => {
        const diagonal = Math.floor(index / COLUMNS) + (index % COLUMNS);

        return (
          <span
            key={index}
            className={cn(
              "relative block size-3 rounded-pixel",
              cell && ramp[cell],
            )}
          >
            {cell && (
              <span
                className="absolute inset-0 animate-pixel-wave rounded-pixel bg-turquoise"
                style={{ animationDelay: `${diagonal * STEP}ms` }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
}
