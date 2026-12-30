"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Titular } from "@/components/ui/titular";
import { VideoPlayer } from "@/components/ui/video-player";
import type { ModuleGroup, ModuleId } from "@/config/modules";
import { cn } from "@/lib/utils";

export type ModuleClip = {
  label: string;
  copy: string;
  video: string;
  poster: string;
  posterAlt: string;
  playAriaLabel: string;
};

export type ModuleCard = {
  id: ModuleId;
  group: ModuleGroup;
  duration: string;
  label: string;
  name: string;
  tag: string;
  /** Casi siempre uno. Con más, aparece el selector sobre el video. */
  clips: ModuleClip[];
};

type ModuleShowcaseProps = {
  cards: ModuleCard[];
  groups: { key: ModuleGroup; label: string }[];
  initial: ModuleId;
  labels: {
    list: string;
    clips: string;
    next: string;
    play: string;
    sound: string;
    cardIntro: string;
  };
};

/** `3` → `04`: el ordinal de la lista, con el cero del diseño. */
const numeral = (index: number) => String(index + 1).padStart(2, "0");

export function ModuleShowcase({
  cards,
  groups,
  initial,
  labels,
}: ModuleShowcaseProps) {
  const [selected, setSelected] = useState<ModuleId>(initial);
  const [clipIndex, setClipIndex] = useState(0);

  /*
   * Los videos se reproducen solos, en silencio y en bucle, pero no desde la
   * carga de la página: arrancan cuando la sección entra en pantalla. Son
   * 5 MB por módulo, y quien nunca baja hasta aquí no tiene por qué pagarlos.
   * A partir de ahí cada cambio de módulo sigue reproduciendo solo.
   */
  const [autoPlay, setAutoPlay] = useState(false);
  /* Quien activa la locución en un módulo la conserva en los siguientes. */
  const [soundOn, setSoundOn] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = stage.current;
    if (autoPlay || !node) return;

    /* Quien pide menos movimiento se queda con el póster y su botón de play;
       un video en bucle es justo lo que esa preferencia evita. */
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setAutoPlay(true);
        observer.disconnect();
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [autoPlay]);

  /* Elegir módulo es un gesto explícito: a partir de aquí se reproduce solo
     aunque la sección aún no hubiera llegado al umbral. */
  const choose = (id: ModuleId) => {
    setSelected(id);
    setClipIndex(0);
    setAutoPlay(true);
  };

  const chooseClip = (position: number) => {
    setClipIndex(position);
    setAutoPlay(true);
  };

  const index = Math.max(
    0,
    cards.findIndex((card) => card.id === selected),
  );
  const current = cards[index];
  const clip = current.clips[clipIndex];
  const next = cards[(index + 1) % cards.length];
  const groupLabel = groups.find((group) => group.key === current.group)?.label;

  return (
    <div className="flex flex-col gap-10 lg:gap-12">
      {/* El mapa de la plataforma, no una nube de pastillas: una columna por
          familia, un módulo por fila y su número delante. Las pastillas
          sueltas se leían como etiquetas de blog; en columnas numeradas se
          leen como el índice de lo que hace Aurora, y el turquesa de la fila
          activa dice sin ambigüedad qué video se está viendo.

          Las columnas solo se abren a partir de `lg`: por debajo es una sola
          lista, así ninguna familia queda huérfana a media rejilla. El
          separador de 1px lo pinta el fondo del contenedor a través del
          `gap`, que es lo único que funciona igual con columnas de 3, 5 y 3
          filas. */}
      <div
        role="group"
        aria-label={labels.list}
        /* 12px, `radius-m`: la rejilla es un bloque. El `overflow-hidden`
           recorta las columnas, que llegan a sangre, para que ninguna se
           salga por la esquina; los separadores de 1px siguen rectos. */
        className="grid gap-px overflow-hidden rounded-md border border-hairline bg-hairline lg:grid-cols-3"
      >
        {groups.map((group) => (
          <div key={group.key} className="flex flex-col bg-surface">
            <p className="border-b border-hairline px-5 py-3.5 text-caption uppercase text-ink-muted">
              <span aria-hidden className="text-accent">
                /
              </span>{" "}
              {group.label}
            </p>

            <div className="flex flex-col py-2">
              {cards
                .map((card, position) => ({ card, position }))
                .filter(({ card }) => card.group === group.key)
                .map(({ card, position }) => {
                  const isActive = card.id === selected;

                  return (
                    <button
                      key={card.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => choose(card.id)}
                      /* 8px, `radius-s`, la medida de la fila seleccionada.
                         Va en la base y no solo en el estado activo para que
                         el relleno del hover tenga la misma curva. */
                      className={cn(
                        "flex items-center gap-3.5 rounded-sm px-5 py-3 text-left transition-colors",
                        isActive
                          ? "bg-accent text-on-accent"
                          : "text-ink hover:bg-ink/5 hover:text-accent",
                      )}
                    >
                      <span
                        /* Ancho fijo y no `tabular-nums`: Mortend no trae
                           cifras de ancho tabular, y sin la caja el `11`
                           corría su etiqueta a la izquierda. */
                        className={cn(
                          "w-6 shrink-0 font-display text-label",
                          isActive ? "text-on-accent/70" : "text-ink-muted",
                        )}
                      >
                        {numeral(position)}
                      </span>
                      <span className="text-label uppercase">{card.label}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      {/* `key`: al cambiar de módulo se monta un reproductor nuevo, así el
          video anterior se detiene y el nuevo empieza desde el principio. */}
      <div ref={stage} className="flex flex-col gap-4">
        {current.clips.length > 1 && (
          <div
            role="group"
            aria-label={labels.clips.replace("{module}", current.label)}
            className="flex flex-wrap gap-2"
          >
            {current.clips.map((option, position) => (
              <button
                key={option.video}
                type="button"
                aria-pressed={position === clipIndex}
                onClick={() => chooseClip(position)}
                className={cn(
                  "inline-flex min-h-11 items-center rounded-sm border px-5 text-label uppercase transition-colors",
                  position === clipIndex
                    ? "border-accent bg-accent text-on-accent"
                    : "border-hairline text-ink hover:border-accent hover:text-accent",
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
        <VideoPlayer
          key={clip.video}
          autoPlay={autoPlay}
          soundOn={soundOn}
          onSoundChange={setSoundOn}
          soundLabel={labels.sound}
          src={clip.video}
          poster={clip.poster}
          posterAlt={clip.posterAlt}
          duration={current.duration}
          playLabel={labels.play}
          playAriaLabel={clip.playAriaLabel}
        />
      </div>

      <div
        aria-live="polite"
        className="flex flex-wrap items-start gap-6 lg:gap-12"
      >
        <div className="flex basis-80 flex-col gap-3">
          {/* La posición en la lista y la familia: quien llega rodando por la
              página sabe dónde está sin volver a mirar arriba. */}
          <p className="text-caption uppercase text-ink-muted">
            <span className="text-accent">{numeral(index)}</span> /{" "}
            {numeral(cards.length - 1)} · {groupLabel}
          </p>

          <Titular
            as="p"
            size="card"
            intro={labels.cardIntro}
            protagonist={current.name}
            complement={current.tag}
          />
        </div>

        <p className="flex-1 basis-72 whitespace-pre-line text-lead">
          {clip.copy}
        </p>

        <button
          type="button"
          onClick={() => choose(next.id)}
          className="inline-flex h-12 items-center gap-3 rounded-sm border border-ink px-5 font-display text-label font-bold uppercase text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {labels.next}
          <ArrowRight aria-hidden className="size-4 text-accent" />
        </button>
      </div>
    </div>
  );
}
