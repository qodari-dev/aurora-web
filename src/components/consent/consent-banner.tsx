"use client";

import { useConsent } from "@/components/consent/consent-provider";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";

type ConsentBannerProps = {
  labels: {
    title: string;
    description: string;
    accept: string;
    reject: string;
    policy: string;
  };
  /** Ruta ya localizada de la política de privacidad. */
  policyHref: string;
};

/**
 * Aviso de cookies analíticas.
 *
 * No es un diálogo modal a propósito: no atrapa el foco ni bloquea la página.
 * El sitio funciona igual sin decidir, y solo se retiene la analítica.
 *
 * Los dos botones tienen el mismo peso visual. Dejar «Rechazar» como un enlace
 * discreto frente a un «Aceptar» destacado invalida el consentimiento, porque
 * deja de ser una elección libre.
 */
export function ConsentBanner({ labels, policyHref }: ConsentBannerProps) {
  const { isBannerOpen, accept, reject } = useConsent();

  if (!isBannerOpen) return null;

  return (
    <div
      role="region"
      aria-label={labels.title}
      /* `pb-28` en móvil: el widget de chat es un iframe con z-index 2147483000
         y ocupa 104px en la esquina inferior derecha, justo encima del botón
         de aceptar. No se puede apilar por debajo, así que se le deja sitio.
         Desde `sm` el aviso va centrado y no llega a esa esquina. */
      className="fixed inset-x-0 bottom-0 z-50 animate-fade-in p-4 pb-28 sm:p-6"
    >
      <div
        data-theme="universo"
        /* 12px, `radius-m`: es una tarjeta flotante, no una franja a sangre. */
        className="mx-auto flex max-w-3xl flex-col gap-5 rounded-md border border-hairline bg-surface p-6 text-ink sm:flex-row sm:items-center sm:gap-8"
      >
        <div className="flex-1">
          <p className="font-display text-label uppercase">{labels.title}</p>
          <p className="mt-2 text-body-sm text-ink-muted">
            {labels.description}{" "}
            <NavLink
              href={policyHref}
              className="underline underline-offset-2 hover:text-accent"
            >
              {labels.policy}
            </NavLink>
          </p>
        </div>

        {/* `shrink-0` para que los botones no se compriman cuando el texto es
            largo; en móvil ocupan el ancho completo y quedan a la misma altura. */}
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Button variant="outline" size="md" onClick={reject}>
            {labels.reject}
          </Button>
          <Button variant="primary" size="md" onClick={accept}>
            {labels.accept}
          </Button>
        </div>
      </div>
    </div>
  );
}
