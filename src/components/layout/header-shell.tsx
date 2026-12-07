"use client";

import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

/**
 * Cáscara del header.
 *
 * Es fijo para que el video del hero corra por detrás, como en el diseño: ahí
 * el header es una banda transparente sobre el video, cerrada por un filete
 * `--hairline`. Ese filete va siempre, también arriba del todo, porque es lo
 * que separa la banda del hero; sin él el titular parecía meterse debajo.
 *
 * Al separarse del inicio se le añade fondo: sin él, el texto del header se
 * perdería sobre las secciones claras.
 */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-theme="universo"
      className={cn(
        "fixed inset-x-0 top-0 z-50 text-ink transition-colors duration-300",
        isScrolled
          ? "border-b border-hairline bg-night/90 backdrop-blur-md"
          : "border-b border-hairline bg-transparent",
      )}
    >
      {children}
    </header>
  );
}
