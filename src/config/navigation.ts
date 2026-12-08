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
 * Enlaces del header, en el mismo orden en que se recorren al bajar: primero
 * cómo funciona, luego qué módulos hay, para quién es y, al final, las dudas.
 * Así el menú es un índice de la página y no una lista suelta.
 *
 * Cuatro y no cinco: el header lleva ahora dos acciones —WhatsApp y el
 * demo—, y «Analíticas» era el enlace más prescindible porque la sección de
 * plataforma se encuentra bajando. Sigue en el footer, que es donde se
 * espera el mapa completo.
 */
export const mainNav: NavItem[] = [
  { labelKey: "howItWorks", href: anchors.howItWorks },
  { labelKey: "modules", href: anchors.modules },
  { labelKey: "industries", href: anchors.industries },
  { labelKey: "faq", href: anchors.faq },
];

/**
 * Las dos columnas de navegación del footer son, juntas, el mapa completo de
 * la portada: las ocho secciones, cada una una sola vez. El header solo lleva
 * cuatro; aquí no hay límite de espacio y es donde se espera el mapa.
 *
 * La primera columna reemplaza a la de «Soluciones», que listaba los tres
 * grupos de módulos —atención, operaciones, marketing y ventas— apuntando los
 * tres a `#modulos`: tres enlaces al mismo sitio, y las tres secciones que
 * faltaban —por qué, el video y los módulos— sin enlace en todo el footer.
 */
export const platformNav: NavItem[] = [
  { labelKey: "why", href: anchors.why },
  { labelKey: "overview", href: anchors.overview },
  { labelKey: "modules", href: anchors.modules },
  { labelKey: "insights", href: anchors.platform },
];

/** Segunda columna del footer: lo que se pregunta al adoptarla. */
export const adoptionNav: NavItem[] = [
  { labelKey: "howItWorks", href: anchors.howItWorks },
  { labelKey: "industries", href: anchors.industries },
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

/** El mismo número, legible. Es lo que se ve en la barra de contacto. */
export const whatsappNumber = "+57 324 300 8918";

/**
 * Redes sociales del footer. Se muestran como iconos, así que `label` es el
 * texto accesible, no un texto visible.
 *
 * WhatsApp repite el enlace de la barra de contacto. Es a propósito: un solo
 * cuadro suelto deja la esquina vacía, y dos sostienen la fila.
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
