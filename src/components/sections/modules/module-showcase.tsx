"use client";

import { ArrowRight } from "lucide-react";
import { useState } from "react";

import { Titular } from "@/components/ui/titular";
import { VideoPlayer } from "@/components/ui/video-player";
import type { ModuleGroup, ModuleId } from "@/config/modules";
import { cn } from "@/lib/utils";

export type ModuleCard = {
  id: ModuleId;
  group: ModuleGroup;
  duration: string;
  label: string;
  name: string;
  tag: string;
  copy: string;
  video: string;
  poster: string;
  posterAlt: string;
  playAriaLabel: string;
};

type ModuleShowcaseProps = {
  cards: ModuleCard[];
  groups: { key: ModuleGroup; label: string }[];
  initial: ModuleId;
  labels: { list: string; next: string; play: string; cardIntro: string };
};

export function ModuleShowcase({
  cards,
  groups,
  initial,
  labels,
}: ModuleShowcaseProps) {
  const [selected, setSelected] = useState<ModuleId>(initial);
  /* El primer módulo se queda en el póster: nadie ha pedido todavía un video
     de 5 MB. A partir del primer cambio, el visitante ya dijo que quiere
     verlos, así que el siguiente arranca solo y en bucle. */
  const [hasChosen, setHasChosen] = useState(false);

  const choose = (id: ModuleId) => {
    setSelected(id);
    setHasChosen(true);
  };

  const index = Math.max(
    0,
    cards.findIndex((card) => card.id === selected),
  );
  const current = cards[index];
  const next = cards[(index + 1) % cards.length];

  return (
    <div className="flex flex-col gap-10 lg:gap-12">
      {/* Las pastillas van agrupadas por familia: once botones seguidos no
          dicen nada, y agrupados se leen como el mapa de la plataforma. */}
      <div
        role="group"
        aria-label={labels.list}
        className="grid gap-8 border-t border-hairline pt-7 sm:grid-cols-2 lg:grid-cols-3"
      >
        {groups.map((group) => (
          <div key={group.key} className="flex flex-col gap-4">
            <p className="text-label uppercase">
              <span aria-hidden className="text-accent">
                /
              </span>{" "}
              {group.label}
            </p>

            <div className="flex flex-wrap gap-2">
              {cards
                .filter((card) => card.group === group.key)
                .map((card) => {
                  const isActive = card.id === selected;

                  return (
                    <button
                      key={card.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => choose(card.id)}
                      className={cn(
                        "h-11 border px-4 text-label uppercase transition-colors",
                        isActive
                          ? "border-accent bg-accent font-semibold text-on-accent"
                          : "border-ink-muted text-ink hover:border-accent hover:text-accent",
                      )}
                    >
                      {card.label}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      {/* `key`: al cambiar de módulo se monta un reproductor nuevo, así el
          video anterior se detiene y el nuevo empieza desde el principio. */}
      <VideoPlayer
        key={current.id}
        autoPlay={hasChosen}
        src={current.video}
        poster={current.poster}
        posterAlt={current.posterAlt}
        duration={current.duration}
        playLabel={labels.play}
        playAriaLabel={current.playAriaLabel}
      />

      <div
        aria-live="polite"
        className="flex flex-wrap items-center gap-6 lg:gap-12"
      >
        <Titular
          as="p"
          size="card"
          className="basis-80"
          intro={labels.cardIntro}
          protagonist={current.name}
          complement={current.tag}
        />

        <p className="flex-1 basis-72 whitespace-pre-line text-lead">
          {current.copy}
        </p>

        <button
          type="button"
          onClick={() => choose(next.id)}
          className="inline-flex h-12 items-center gap-3 border border-ink px-5 font-display text-label font-bold uppercase text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {labels.next}
          <ArrowRight aria-hidden className="size-4 text-accent" />
        </button>
      </div>
    </div>
  );
}
