import { cn } from "@/lib/utils";

/**
 * La regla que abre cada sección:
 *
 *   ─────────────────────────────────────────────
 *     /   AURORA / EN 44 SEGUNDOS   /          ·
 *   ─────────────────────────────────────────────
 *
 * `labels` admite varios tramos; el primero va en turquesa cuando
 * `accentFirst`, igual que en el manual de marca.
 */

type SectionRuleProps = {
  labels: string[];
  /** Pinta el primer tramo en turquesa (se usa para el nombre de la marca). */
  accentFirst?: boolean;
  /** Barra de cierre a la derecha del texto. */
  closing?: boolean;
  className?: string;
};

export function SectionRule({
  labels,
  accentFirst = false,
  closing = true,
  className,
}: SectionRuleProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 border-y border-hairline py-1.5 text-label uppercase text-ink lg:gap-4",
        className,
      )}
    >
      <span aria-hidden className="w-6 text-center text-accent lg:w-12">
        /
      </span>

      <p className="flex flex-wrap items-center gap-x-2">
        {labels.map((label, index) => (
          <span key={label} className="flex items-center gap-x-2">
            {index > 0 && (
              <span aria-hidden className="text-accent">
                /
              </span>
            )}
            <span className={cn(index === 0 && accentFirst && "text-accent")}>
              {label}
            </span>
          </span>
        ))}
      </p>

      {closing && (
        <span aria-hidden className="text-accent">
          /
        </span>
      )}

      <span aria-hidden className="flex-1" />
      {/* El latido es decorativo: `prefers-reduced-motion` lo apaga en
          globals.css, donde vive la regla global. */}
      <span
        aria-hidden
        className="mr-2 size-[5px] animate-beacon rounded-full bg-accent"
      />
    </div>
  );
}
