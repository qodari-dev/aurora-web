"use client";

import { useConsent } from "@/components/consent/consent-provider";

/**
 * Reabre el aviso de cookies desde el footer.
 *
 * No es un adorno: la política de privacidad promete «las herramientas de
 * preferencias disponibles en nuestro sitio web», y esto es esa herramienta.
 * Sin ella la decisión sería irrevocable y la cláusula, falsa.
 */
export function CookiePreferencesLink({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const { openBanner } = useConsent();

  return (
    <button type="button" onClick={openBanner} className={className}>
      {label}
    </button>
  );
}
