import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Enlaces del header y del footer. `labelKey` apunta a `nav` en los
 * diccionarios, de modo que añadir un enlace obliga a traducirlo en `es.json`
 * y `en.json`.
 *
 * `href` puede ser un ancla (`#seccion`) o una ruta interna (`/privacidad`);
 * las rutas se prefijan con el idioma en `localizedHref`.
 */
export type NavItem = {
  labelKey: keyof Dictionary["nav"];
  href: string;
};

/** Anclas de las secciones de la portada. El `id` lo pone cada sección. */
export const anchors = {
  why: "#por-que",
  overview: "#video",
  howItWorks: "#como-funciona",
  modules: "#modulos",
  platform: "#plataforma",
  industries: "#industrias",
  security: "#seguridad",
  faq: "#preguntas",
} as const;

/**
 * Enlaces del header, en el orden en que aparecen en la página.
 *
 * Cinco destinos distintos: el canvas rotula el primero «Soluciones», pero
 * esa etiqueta apuntaría a la misma sección que «Módulos», así que aquí cada
 * enlace lleva a un sitio diferente. Cinco es el techo: a 1024px seis
 * etiquetas ya no caben junto al logo y el CTA.
 */
export const mainNav: NavItem[] = [
  { labelKey: "modules", href: anchors.modules },
  { labelKey: "howItWorks", href: anchors.howItWorks },
  { labelKey: "insights", href: anchors.platform },
  { labelKey: "industries", href: anchors.industries },
  { labelKey: "faq", href: anchors.faq },
];

/**
 * Columna «Soluciones» del footer: los tres grupos de módulos. Los tres caen
 * en la misma sección —ahí viven las pastillas— y por eso no ocupan header.
 */
export const solutionsNav: NavItem[] = [
  { labelKey: "customerService", href: anchors.modules },
  { labelKey: "operations", href: anchors.modules },
  { labelKey: "sales", href: anchors.modules },
];

/**
 * Columna «Conoce Aurora» del footer. Cubre las secciones que el header deja
 * fuera por espacio: el footer no tiene ese límite y es donde se espera
 * encontrar el mapa completo.
 */
export const footerNav: NavItem[] = [
  { labelKey: "howItWorks", href: anchors.howItWorks },
  { labelKey: "industries", href: anchors.industries },
  { labelKey: "insights", href: anchors.platform },
  { labelKey: "security", href: anchors.security },
  { labelKey: "faq", href: anchors.faq },
];

export const legalLinks: NavItem[] = [
  { labelKey: "privacy", href: "/privacidad" },
  { labelKey: "terms", href: "/terminos" },
];

/**
 * CTA principal. Lo usan todos los botones «Agenda un demo» (header, menú
 * móvil, hero, implementación y cierre), así que cambiar el destino aquí los
 * actualiza todos.
 *
 * Apunta a la página de reservas de Google Calendar. Si algún día se quiere
 * mantener a la gente dentro del sitio, se sustituye por una ruta propia
 * (p. ej. `/agendar`) que embeba el calendario.
 */
export const headerCta = {
  labelKey: "cta",
  href: "https://calendar.google.com/calendar/appointments/schedules/AcZssZ3EsUMxoQPrB0E8us3oRa-arfEbiL57s9Cz3RhQVF0Ydd-UyqJ-JZy3FEnmXTFTurXk0T8cRLeH",
} satisfies NavItem;

/** Canal comercial de WhatsApp. El número debe ir sin espacios ni símbolos. */
export const whatsappHref = "https://wa.me/573243008918";

/**
 * Redes sociales del footer. Se muestran como iconos, así que `label` es el
 * texto accesible, no un texto visible.
 */
export const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/linkaurora",
    icon: "linkedin",
  },
  {
    label: "WhatsApp",
    href: whatsappHref,
    icon: "whatsapp",
  },
] as const;

/** Correo de contacto. No se traduce, así que no vive en los diccionarios. */
export const contactEmail = "hello@linkaurora.com";
