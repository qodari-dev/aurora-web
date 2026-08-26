"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";

import {
  clearAnalyticsCookies,
  readConsent,
  readServerConsent,
  subscribeConsent,
  writeConsent,
  type ConsentSnapshot,
  type ConsentState,
} from "@/lib/consent";

type ConsentContextValue = {
  consent: ConsentSnapshot;
  /** Se muestra si no hay decisión, o si se reabrió desde el footer. */
  isBannerOpen: boolean;
  accept: () => void;
  reject: () => void;
  openBanner: () => void;
};

const ConsentContext = createContext<ConsentContextValue | null>(null);

/**
 * Estado del consentimiento, compartido entre el banner, la analítica y el
 * enlace de preferencias del footer.
 *
 * La decisión se lee con `useSyncExternalStore` y no con un efecto: el
 * almacenamiento es estado externo a React, y leerlo así evita el render en
 * cascada de montar, leer y volver a renderizar. De paso, la suscripción
 * escucha el evento `storage`, con lo que la decisión se propaga entre
 * pestañas abiertas.
 */
export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    readServerConsent,
  );

  /* Estado propio de la interfaz, no de la decisión: si vale `true` el banner
     se muestra aunque ya se hubiera respondido. */
  const [reopened, setReopened] = useState(false);

  const decide = useCallback((state: ConsentState) => {
    writeConsent(state);
    setReopened(false);
    /* Al rechazar hay que retirar lo que se hubiera guardado antes; si no, la
       decisión no tiene efecto para quien ya había aceptado. */
    if (state === "denied") clearAnalyticsCookies();
  }, []);

  const accept = useCallback(() => decide("granted"), [decide]);
  const reject = useCallback(() => decide("denied"), [decide]);
  const openBanner = useCallback(() => setReopened(true), []);

  return (
    <ConsentContext
      value={{
        consent,
        isBannerOpen: consent === "unset" || reopened,
        accept,
        reject,
        openBanner,
      }}
    >
      {children}
    </ConsentContext>
  );
}

export function useConsent() {
  const value = useContext(ConsentContext);
  if (!value) throw new Error("useConsent requiere <ConsentProvider>");
  return value;
}
