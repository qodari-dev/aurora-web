/**
 * Consentimiento de cookies analíticas.
 *
 * La decisión se guarda en `localStorage` y no en una cookie: el servidor no
 * necesita conocerla —las páginas son estáticas y el bloqueo ocurre en el
 * cliente— y así la propia preferencia no añade una cookie más.
 */

export type ConsentState = "granted" | "denied";

/**
 * Lo que puede leerse en un render.
 *
 * `pending` es el valor del servidor y del primer render de hidratación: el
 * HTML es estático y no puede conocer la decisión, así que hasta que el
 * navegador no lee el almacenamiento no se pinta ni banner ni analítica.
 * `unset` significa ya leído y sin decisión, que es cuando aparece el banner.
 */
export type ConsentSnapshot = ConsentState | "unset" | "pending";

const STORAGE_KEY = "aurora-consent";

const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

/**
 * Notifica los cambios propios y también los de otras pestañas: el evento
 * `storage` solo se dispara en las demás, de modo que rechazar en una detiene
 * la analítica en todas.
 */
export function subscribeConsent(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);

  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function readConsent(): ConsentSnapshot {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "granted" || stored === "denied" ? stored : "unset";
  } catch {
    /* Modo privado o almacenamiento deshabilitado: se trata como «sin
       decidir», que es el estado sin analítica. */
    return "unset";
  }
}

/** El servidor nunca conoce la decisión. */
export function readServerConsent(): ConsentSnapshot {
  return "pending";
}

export function writeConsent(state: ConsentState) {
  try {
    localStorage.setItem(STORAGE_KEY, state);
  } catch {
    /* Si no se puede guardar, la decisión vale para esta sesión y el banner
       volverá a aparecer. Preferible a romper la interacción. */
  }
  emit();
}

/**
 * Borra las cookies propias que hayan escrito Google Analytics (`_ga`, `_gid`,
 * `_gat`) y Microsoft Clarity (`_clck`, `_clsk`).
 *
 * Sin esto, «rechazar» no haría nada para quien aceptó antes: los scripts
 * dejan de cargarse, pero las cookies siguen en el navegador identificando a
 * esa persona durante meses.
 *
 * Alcanza solo a las de primera parte. Las que Clarity guarda bajo
 * `.clarity.ms` pertenecen a otro dominio y ningún script nuestro puede
 * tocarlas; dejan de recibir datos al no cargarse el tag, y caducan solas.
 *
 * Se prueba con cada sufijo del dominio (`aurora.com`, `.aurora.com`) porque
 * se escriben en el dominio registrable, no en el host completo, y una cookie
 * solo se borra repitiendo el dominio y la ruta con que se creó.
 */
export function clearAnalyticsCookies() {
  const parts = location.hostname.split(".");
  const domains = [
    undefined,
    ...parts.map((_, index) => `.${parts.slice(index).join(".")}`),
  ];

  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0]?.trim();
    if (!name || !/^_(ga|gid|gat|clck|clsk)/.test(name)) continue;

    for (const domain of domains) {
      document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT${
        domain ? `; domain=${domain}` : ""
      }`;
    }
  }
}
