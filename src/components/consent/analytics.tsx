"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import Script from "next/script";

import { useConsent } from "@/components/consent/consent-provider";

type AnalyticsProps = {
  gaId?: string;
  clarityId?: string;
};

/**
 * Analítica del sitio, sujeta al consentimiento.
 *
 * El bloqueo consiste en no renderizar nada: tanto `gtag.js` como el tag de
 * Clarity escriben cookies en cuanto se ejecutan, así que cargarlos y
 * «apagarlos» después llegaría tarde. Mientras esto devuelva `null` no existen
 * las etiquetas, no hay peticiones de red y no hay cookies.
 */
export function Analytics({ gaId, clarityId }: AnalyticsProps) {
  const { consent } = useConsent();

  if (consent !== "granted") return null;

  return (
    <>
      {gaId && <GoogleAnalytics gaId={gaId} />}

      {/* La URL del tag es el script; el fragmento que da Clarity solo es un
          cargador asíncrono con una cola de comandos que aquí no se usa.
          `afterInteractive` lo deja fuera de la carga inicial: son mapas de
          calor, no deben competir con el contenido. */}
      {clarityId && (
        <Script
          id="clarity"
          strategy="afterInteractive"
          src={`https://www.clarity.ms/tag/${clarityId}`}
        />
      )}
    </>
  );
}
