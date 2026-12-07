"use client";

import { useId, useState } from "react";

import { cn } from "@/lib/utils";

type FaqListProps = {
  items: { question: string; answer: string }[];
  className?: string;
};

/**
 * Acordeón de preguntas. Solo una abierta a la vez —la primera al cargar—,
 * para que la lista siga siendo escaneable de un vistazo.
 *
 * Se mantiene como botón + región en vez de `<details>` porque el signo de la
 * derecha y la numeración son parte del diseño y `<summary>` no deja colocar
 * los suyos sin pelearse con el marcador nativo en Safari.
 */
export function FaqList({ items, className }: FaqListProps) {
  const [openIndex, setOpenIndex] = useState(0);
  const id = useId();

  return (
    <div className={cn("border-t border-hairline", className)}>
      {items.map((item, index) => {
        const isOpen = index === openIndex;
        const panelId = `${id}-panel-${index}`;
        const buttonId = `${id}-button-${index}`;

        return (
          <div key={item.question} className="border-b border-hairline">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="flex min-h-18 w-full items-center gap-5 py-4 text-left transition-colors hover:text-accent"
              >
                <span className="w-8 shrink-0 font-display text-label text-accent">
                  {String(index + 1).padStart(2, "0")}.
                </span>
                <span className="flex-1 text-h4">{item.question}</span>
                <span
                  aria-hidden
                  className="w-6 text-center font-display text-h3 text-accent"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pr-11 pb-6 pl-13 text-body text-ink-muted"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
