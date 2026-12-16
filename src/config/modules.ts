/**
 * Los doce módulos de Aurora y el video que muestra cada uno.
 *
 * Aquí vive solo lo que no se traduce: el identificador, el grupo al que
 * pertenece y los archivos. El nombre, la etiqueta y el texto están en los
 * diccionarios (`modules.items.<id>`), de modo que añadir un módulo obliga a
 * escribirlo en los dos idiomas.
 *
 * Los videos se renderizan en el proyecto `remotion/aurora` y se copian a
 * `public/videos/modules/` con `ffmpeg -c copy -movflags +faststart`
 * (sin recomprimir: el texto de la interfaz no admite otra pasada de h264).
 * El póster es un fotograma del propio video, a 1280×720 en WebP.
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
  | "ventas"
  | "encargos"
  | "oportunidades";

export type ModuleMedia = {
  id: ModuleId;
  group: ModuleGroup;
  /** Duración del video, ya formateada: se imprime en el botón de play. */
  duration: string;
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
  { id: "ventas", group: "sales", duration: "0:39" },
  { id: "encargos", group: "sales", duration: "0:39" },
  { id: "oportunidades", group: "sales", duration: "0:39" },
];

/** Grupos en el orden en que se muestran sobre las pastillas. */
export const moduleGroups: ModuleGroup[] = [
  "customerService",
  "operations",
  "sales",
];

/** El módulo que se ve al cargar la sección. */
export const defaultModule: ModuleId = "tramites";

export const moduleVideo = (id: ModuleId) => `/videos/modules/${id}.mp4`;
export const modulePoster = (id: ModuleId) =>
  `/videos/posters/modules/${id}.webp`;

/** Video de fondo del hero: 28 s, en bucle y sin audio. */
export const heroVideo = {
  src: "/videos/hero-loop.mp4",
  poster: "/videos/posters/hero-loop.webp",
} as const;

/** Video principal: el recorrido completo de un día con Aurora. */
export const overviewVideo = {
  src: "/videos/overview.mp4",
  poster: "/videos/posters/overview.webp",
  duration: "0:44",
} as const;
