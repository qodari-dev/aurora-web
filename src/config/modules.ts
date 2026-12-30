import type { Locale } from "@/i18n/config";

/**
 * Los once módulos de Aurora y los videos que muestran cada uno.
 *
 * Aquí vive solo lo que no se traduce: el identificador, el grupo al que
 * pertenece y los archivos. El nombre, la etiqueta y el texto están en los
 * diccionarios (`modules.items.<id>`), de modo que añadir un módulo obliga a
 * escribirlo en los dos idiomas.
 *
 * Los videos se renderizan en el proyecto `remotion/aurora`, con locución y
 * textos en cada idioma, y se copian a `public/videos/<idioma>/` con
 * `ffmpeg -c copy -movflags +faststart` (sin recomprimir: el texto de la
 * interfaz no admite otra pasada de h264). El póster es un fotograma del
 * propio video, a 1280×720 en WebP. Los nombres son iguales en los dos idiomas.
 */

export type ModuleGroup = "customerService" | "operations" | "sales";

export type ModuleId =
  | "atencion"
  | "pqrs"
  | "encuestas"
  | "certificados"
  | "tramites"
  | "agenda"
  | "cobros"
  | "empleo"
  | "marketing"
  | "tienda"
  | "ventas";

export type ModuleMedia = {
  id: ModuleId;
  group: ModuleGroup;
  /** Duración del video, ya formateada: se imprime en el botón de play. */
  duration: string;
  /**
   * Archivos de video, sin extensión. Si falta, es uno solo y se llama como el
   * módulo. Con más de uno, la ficha deja elegir entre ellos y el diccionario
   * trae sus nombres en `clips`, en el mismo orden.
   */
  videos?: string[];
};

/** El orden manda: es el de las pastillas y el del botón «siguiente módulo». */
export const modules: ModuleMedia[] = [
  { id: "atencion", group: "customerService", duration: "0:44" },
  { id: "pqrs", group: "customerService", duration: "0:44" },
  { id: "encuestas", group: "customerService", duration: "0:44" },
  { id: "certificados", group: "operations", duration: "0:39" },
  { id: "tramites", group: "operations", duration: "0:39" },
  { id: "agenda", group: "operations", duration: "0:39" },
  { id: "cobros", group: "operations", duration: "0:39" },
  { id: "empleo", group: "operations", duration: "0:39" },
  { id: "marketing", group: "sales", duration: "0:39" },
  {
    id: "tienda",
    group: "sales",
    duration: "0:39",
    videos: ["tienda-catalogo", "tienda-a-la-medida"],
  },
  {
    id: "ventas",
    group: "sales",
    duration: "0:39",
    /* No se llama `ventas`: esa ruta fue antes el video de pedidos, y una
       caché podría seguir sirviéndolo. */
    videos: ["ventas-seguimiento"],
  },
];

/** Grupos en el orden en que se muestran sobre las pastillas. */
export const moduleGroups: ModuleGroup[] = [
  "customerService",
  "operations",
  "sales",
];

/** El módulo que se ve al cargar la sección. */
export const defaultModule: ModuleId = "tramites";

export const moduleVideo = (file: string, locale: Locale) =>
  `/videos/${locale}/modules/${file}.mp4`;
export const modulePoster = (file: string, locale: Locale) =>
  `/videos/${locale}/posters/modules/${file}.webp`;

/** Video de fondo del hero: 28 s, en bucle y sin audio. */
export const heroVideo = (locale: Locale) => ({
  src: `/videos/${locale}/hero-loop.mp4`,
  poster: `/videos/${locale}/posters/hero-loop.webp`,
});

/** Video principal: el recorrido completo de un día con Aurora. */
export const overviewVideo = (locale: Locale) => ({
  src: `/videos/${locale}/overview.mp4`,
  poster: `/videos/${locale}/posters/overview.webp`,
  duration: "0:44",
});
