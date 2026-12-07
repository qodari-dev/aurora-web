"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

type VideoPlayerProps = {
  src: string;
  poster: string;
  /** Descripción del fotograma de portada, para lectores de pantalla. */
  posterAlt: string;
  /** Texto del botón: «Ver video completo». */
  playLabel: string;
  /** Etiqueta accesible completa del botón (incluye de qué video se trata). */
  playAriaLabel: string;
  duration: string;
  /** Pie de foto opcional, en el paréntesis de la marca. */
  caption?: string;
  className?: string;
};

/**
 * Video bajo demanda: hasta que no se pulsa play no se descarga un solo byte
 * de video, solo el póster (≈30 KB). Son trece videos de ~5 MB en la página,
 * así que cargarlos antes de tiempo costaría toda la visita.
 */
export function VideoPlayer({
  src,
  poster,
  posterAlt,
  playLabel,
  playAriaLabel,
  duration,
  caption,
  className,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <figure className={cn("m-0 flex flex-col gap-3", className)}>
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        {isPlaying ? (
          /* `autoPlay` solo aparece tras el clic, así que no es reproducción
             automática: es la continuación del gesto del visitante. */
          <video
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            className="size-full object-cover"
          />
        ) : (
          <>
            <Image
              src={poster}
              alt={posterAlt}
              fill
              sizes="(min-width: 1024px) 800px, 100vw"
              className="object-cover"
            />
            <button
              type="button"
              aria-label={playAriaLabel}
              onClick={() => setIsPlaying(true)}
              className="absolute bottom-6 left-6 inline-flex h-13 items-center gap-3 bg-accent px-6 font-display text-label font-bold uppercase text-on-accent transition-colors hover:bg-accent/85"
            >
              <Play aria-hidden className="size-4 fill-current" />
              {playLabel} · {duration}
            </button>
          </>
        )}
      </div>

      {caption && (
        <figcaption className="text-caption uppercase text-ink-muted">
          ({caption})
        </figcaption>
      )}
    </figure>
  );
}
