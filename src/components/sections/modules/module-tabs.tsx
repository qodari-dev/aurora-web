"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "@/lib/utils";

export type ModuleTab = {
  /** Ancla de la URL. Es también el destino de los enlaces del header. */
  anchor: string;
  label: string;
  /**
   * El icono llega ya renderizado, no como componente: las funciones no
   * cruzan la frontera entre Server y Client Components, los elementos sí.
   */
  icon: React.ReactNode;
};

type ModuleTabsProps = {
  tabs: ModuleTab[];
  /** Un panel por pestaña, en el mismo orden. */
  panels: React.ReactNode[];
  className?: string;
};

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};

const readHash = () => window.location.hash.slice(1);

/**
 * Pestañas de módulos.
 *
 * La pestaña activa sale del hash de la URL, no solo de un estado interno:
 * los enlaces «Operaciones» y «Marketing» del header apuntan aquí y deben
 * abrir la pestaña que les corresponde, tanto al llegar desde otra página como
 * al pulsarlos ya estando en esta.
 *
 * Al pulsar una pestaña se actualiza el hash con `replaceState` para que la
 * URL siga siendo compartible, sin ensuciar el historial de navegación.
 */
export function ModuleTabs({ tabs, panels, className }: ModuleTabsProps) {
  const baseId = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  /* `useSyncExternalStore` en vez de leer el hash en un efecto: evita el
     parpadeo de renderizar la primera pestaña y corregirla después. */
  const hash = useSyncExternalStore(subscribeToHash, readHash, () => "");
  const fromHash = tabs.findIndex((tab) => tab.anchor === hash);

  const [picked, setPicked] = useState<number | null>(null);
  const active = picked ?? (fromHash >= 0 ? fromHash : 0);

  /* Si el hash cambia (clic en el header estando ya aquí), manda el hash. */
  useEffect(() => {
    const onHashChange = () => setPicked(null);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const select = (index: number) => {
    setPicked(index);
    history.replaceState(null, "", `#${tabs[index].anchor}`);
  };

  /* Flechas para moverse entre pestañas, como espera el patrón ARIA. */
  const onKeyDown = (event: React.KeyboardEvent) => {
    const delta =
      event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;

    event.preventDefault();
    const next = (active + delta + tabs.length) % tabs.length;
    select(next);
    buttons.current[next]?.focus();
  };

  return (
    <div className={className}>
      <div
        role="tablist"
        onKeyDown={onKeyDown}
        className="flex flex-wrap gap-x-8 gap-y-3 border-b border-border"
      >
        {tabs.map((tab, index) => {
          const isActive = index === active;

          return (
            <button
              key={tab.anchor}
              /* El `id` es el ancla: así el enlace del header puede desplazarse
                 hasta aquí y a la vez seleccionar la pestaña. */
              id={tab.anchor}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`${baseId}-panel-${index}`}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(index)}
              className={cn(
                "-mb-px flex items-center gap-2 border-b-2 pb-3 text-body-lg transition-colors",
                isActive
                  ? "border-highlight text-highlight"
                  : "border-transparent text-ink-subtle hover:text-ink-body",
              )}
            >
              {tab.icon}
              {tab.label}
            </button>
          );
        })}
      </div>

      {panels.map((panel, index) => (
        <div
          key={tabs[index].anchor}
          id={`${baseId}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={tabs[index].anchor}
          hidden={index !== active}
          className="pt-12 lg:pt-16"
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
