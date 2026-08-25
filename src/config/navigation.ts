import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Enlaces del header. `labelKey` apunta a `nav` en los diccionarios, de modo
 * que añadir un enlace obliga a traducirlo en `es.json` y `en.json`.
 *
 * `href` puede ser un ancla (`#seccion`) o una ruta interna (`/producto`);
 * las rutas se prefijan con el idioma en `localizedHref`.
 */
export type NavItem = {
  labelKey: keyof Dictionary["nav"];
  href: string;
};

/** CTA secundario del hero. La sección deriva su `id` de aquí. */
export const howItWorksHref = "#como-funciona";

/**
 * Pestañas de «Módulos de Aurora». La sección deriva de aquí el ancla de cada
 * pestaña, así que el orden importa. El footer las ofrece como enlaces
 * directos: son destinos útiles, pero los tres caen en la misma sección y por
 * eso no ocupan el header.
 */
export const moduleTabs: NavItem[] = [
  { labelKey: "customerService", href: "#atencion-al-cliente" },
  { labelKey: "operations", href: "#operaciones" },
  { labelKey: "marketing", href: "#marketing" },
];

/**
 * Enlaces del header: cuatro secciones distintas repartidas por la página, en
 * el orden en que aparecen. Son las preguntas que trae quien llega — qué hace,
 * cómo funciona, si sirve para lo mío, y las dudas sueltas.
 *
 * Cuatro es el techo: a 1024px cinco etiquetas dejan 25px de margen.
 */
export const mainNav: NavItem[] = [
  { labelKey: "solutions", href: "#modulos" },
  { labelKey: "howItWorks", href: howItWorksHref },
  { labelKey: "industries", href: "#industrias" },
  { labelKey: "faq", href: "#preguntas" },
];

/**
 * Columna «Conoce Aurora» del footer. Cubre las secciones que el header deja
 * fuera por espacio: el footer no tiene ese límite y es donde se espera
 * encontrar el mapa completo.
 */
export const footerNav: NavItem[] = [
  { labelKey: "howItWorks", href: howItWorksHref },
  { labelKey: "insights", href: "#analiticas" },
  { labelKey: "security", href: "#seguridad" },
  { labelKey: "industries", href: "#industrias" },
  { labelKey: "faq", href: "#preguntas" },
];

/**
 * CTA principal. Lo usan los cuatro botones «Agenda un demo» (header, menú
 * móvil, servicio al cliente y cierre), así que cambiar el destino aquí los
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
 *
 * YouTube está retirado hasta que exista el canal; para reactivarlo basta
 * añadir `{ label: "YouTube", href: "…", icon: "youtube" }`, que el icono
 * sigue disponible en `brand-icons.tsx`.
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

export const legalLinks: NavItem[] = [
  { labelKey: "privacy", href: "/privacidad" },
  { labelKey: "terms", href: "/terminos" },
];
