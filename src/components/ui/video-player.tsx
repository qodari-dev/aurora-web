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
  /**
   * Reproduce en silencio y en bucle, sin esperar al botón. Quien lo activa
   * decide cuándo: en los módulos, al llegar la sección a la pantalla o al
   * cambiar de módulo. Silencio porque el navegador no autoreproduce con
   * sonido, y bucle porque el video es una demostración continua.
   */
  autoPlay?: boolean;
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
  autoPlay = false,
  className,
}: VideoPlayerProps) {
  const [playedByClick, setPlayedByClick] = useState(false);

  /* Derivado, no copiado al estado: `autoPlay` puede volverse true con el
     componente ya montado —cuando la sección entra en pantalla— y un estado
     espejo obligaría a sincronizarlo desde un efecto. */
  const isPlaying = autoPlay || playedByClick;

  return (
    <figure className={cn("m-0 flex flex-col gap-3", className)}>
      {/* 16px, `radius-l`: el marco de video es la pieza más grande de la
          escala. El `overflow-hidden` ya estaba y es lo que recorta el video,
          la imagen de portada y el botón de play contra la esquina. */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
        {isPlaying ? (
          /* En los dos casos la reproducción nace de un gesto: el clic en
             play, o el cambio de módulo. El bucle silencioso solo se activa
             en el segundo, donde el video hace de demostración continua. */
          <video
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            loop={autoPlay}
            muted={autoPlay}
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
              onClick={() => setPlayedByClick(true)}
              className="absolute bottom-6 left-6 inline-flex h-13 items-center gap-3 rounded-sm bg-accent px-6 font-display text-label font-bold uppercase text-on-accent transition-colors hover:bg-accent/85"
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
