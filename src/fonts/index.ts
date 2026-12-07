import localFont from "next/font/local";

/**
 * Las tres familias de la marca, autoalojadas.
 *
 * Los `.otf` del manual de marca se convirtieron a `woff2` con subconjunto
 * latino (ASCII + acentos y signos del español): 11 archivos, 140 KB en total.
 * Para regenerarlos tras un cambio de marca: `pyftsubset <fuente> --flavor=woff2
 * --unicodes=U+0000-00FF,U+2000-206F,…`.
 *
 * `display: "swap"` en las tres: el texto se lee desde el primer frame con la
 * fuente de sistema y salta a la de marca al cargar. Mortend y Clash pesan
 * 12 KB por peso, así que el salto dura muy poco.
 */

/** Mortend — titulares, cifras y botones. Solo caja alta. */
export const mortend = localFont({
  variable: "--font-mortend",
  display: "swap",
  src: [
    { path: "./mortend-300.woff2", weight: "300", style: "normal" },
    { path: "./mortend-400.woff2", weight: "400", style: "normal" },
    { path: "./mortend-700.woff2", weight: "700", style: "normal" },
    { path: "./mortend-800.woff2", weight: "800", style: "normal" },
  ],
});

/** Clash Display — interfaz y texto corrido. */
export const clashDisplay = localFont({
  variable: "--font-clash",
  display: "swap",
  src: [
    { path: "./clash-400.woff2", weight: "400", style: "normal" },
    { path: "./clash-500.woff2", weight: "500", style: "normal" },
    { path: "./clash-600.woff2", weight: "600", style: "normal" },
    { path: "./clash-700.woff2", weight: "700", style: "normal" },
  ],
});

/**
 * Gotham — texto largo de lectura (páginas legales).
 *
 * `preload: false` a propósito: la portada no la usa, y precargarla costaría
 * 40 KB en la primera visita para nada.
 */
export const gotham = localFont({
  variable: "--font-gotham",
  display: "swap",
  preload: false,
  src: [
    { path: "./gotham-400.woff2", weight: "400", style: "normal" },
    { path: "./gotham-500.woff2", weight: "500", style: "normal" },
    { path: "./gotham-700.woff2", weight: "700", style: "normal" },
  ],
});
