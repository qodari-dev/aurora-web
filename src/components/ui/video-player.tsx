"use client";

import Image from "next/image";
import { Play, Volume2 } from "lucide-react";
import { useRef, useState } from "react";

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
  /**
   * Solo con `autoPlay`: la locución está activa. Lo guarda quien monta el
   * reproductor, para que siga activa al pasar al siguiente video.
   */
  soundOn?: boolean;
  onSoundChange?: (on: boolean) => void;
  /** Texto del botón que activa la locución: «Escuchar con voz». */
  soundLabel?: string;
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
  soundOn = false,
  onSoundChange,
  soundLabel,
  className,
}: VideoPlayerProps) {
  const [playedByClick, setPlayedByClick] = useState(false);
  const video = useRef<HTMLVideoElement>(null);

  /* Derivado, no copiado al estado: `autoPlay` puede volverse true con el
     componente ya montado —cuando la sección entra en pantalla— y un estado
     espejo obligaría a sincronizarlo desde un efecto. */
  const isPlaying = autoPlay || playedByClick;
  const isSilentLoop = autoPlay && !soundOn;

  /* Desde el principio: la locución cuenta una historia y a mitad del bucle
     no se entiende. */
  const listen = () => {
    if (!video.current) return;
    video.current.currentTime = 0;
    video.current.muted = false;
    void video.current.play();
    onSoundChange?.(true);
  };

  return (
    <figure className={cn("relative m-0 flex flex-col gap-3", className)}>
      {/* 16px, `radius-l`: el marco de video es la pieza más grande de la
          escala. El `overflow-hidden` ya estaba y es lo que recorta el video,
          la imagen de portada y el botón de play contra la esquina. */}
      <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
        {isPlaying ? (
          /* En los dos casos la reproducción nace de un gesto: el clic en
             play, o el cambio de módulo. El bucle silencioso solo se activa
             en el segundo, donde el video hace de demostración continua. */
          <video
            ref={video}
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            loop={isSilentLoop}
            muted={isSilentLoop}
            /* El altavoz de los controles nativos cuenta igual que el botón. */
            onVolumeChange={(event) =>
              onSoundChange?.(!event.currentTarget.muted)
            }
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

      {/* En móvil va debajo: encima taparía medio video. Desde `sm` ocupa la
          esquina superior izquierda, que los videos dejan libre. */}
      {isSilentLoop && soundLabel && (
        <button
          type="button"
          onClick={listen}
          className="inline-flex min-h-11 items-center justify-center gap-2.5 rounded-sm bg-accent px-6 font-display text-label font-bold uppercase text-on-accent transition-colors hover:bg-accent/85 sm:absolute sm:top-6 sm:left-6"
        >
          <Volume2 aria-hidden className="size-4" />
          {soundLabel}
        </button>
      )}

      {caption && (
        <figcaption className="text-caption uppercase text-ink-muted">
          ({caption})
        </figcaption>
      )}
    </figure>
  );
}
