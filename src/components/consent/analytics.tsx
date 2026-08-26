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

      {/* Fragmento oficial de Clarity, no un `<Script src>` a secas.
          La primera línea define `window.clarity` como función-cola antes de
          pedir el tag, y el tag la necesita para arrancar: sin ella lanza
          «a[c] is not a function» y no llega a abrir sesión.

          `afterInteractive` lo deja fuera de la carga inicial: son mapas de
          calor, no deben competir con el contenido. */}
      {/* El `id` no puede ser «clarity»: un elemento con ese id pasa a ser
          `window.clarity` por el acceso por nombre del DOM, el `||` del
          arranque lo da por bueno y nunca crea la función-cola. */}
      {clarityId && (
        <Script id="clarity-init" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window,document,"clarity","script",${JSON.stringify(clarityId)});`}
        </Script>
      )}
    </>
  );
}
