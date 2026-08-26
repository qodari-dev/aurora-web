/**
 * Datos del sitio que dependen del despliegue.
 *
 * La URL se puede sobrescribir con `NEXT_PUBLIC_SITE_URL` para entornos de
 * preview (Vercel y similares), donde el dominio no es el de producción y las
 * URLs absolutas de Open Graph apuntarían al sitio equivocado.
 */
export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://linkaurora.com",
);

/** Imagen que se muestra al compartir el enlace. Sin texto, sirve para ES y EN. */
export const openGraphImage = {
  url: "/meta-image.png",
  width: 1200,
  height: 630,
} as const;

/** ID de medición de GA4. No es un secreto: viaja en el HTML de la página. */
const GA_MEASUREMENT_ID = "G-08NHNHDCCE";

/**
 * Solo se activa en builds de producción, para que el tráfico de `next dev`
 * no entre en las métricas.
 *
 * `NEXT_PUBLIC_GA_ID` lo sobrescribe: con otro ID apunta a otra propiedad, y
 * con la cadena vacía apaga el seguimiento (útil en los despliegues de preview,
 * que también son builds de producción y si no contaminarían los datos reales).
 */
export const googleAnalyticsId =
  process.env.NEXT_PUBLIC_GA_ID ??
  (process.env.NODE_ENV === "production" ? GA_MEASUREMENT_ID : undefined);

/** ID de proyecto de Microsoft Clarity. Tampoco es un secreto. */
const CLARITY_PROJECT_ID = "y8hm20z2zl";

/**
 * Mapas de calor, mapas de scroll y grabación de sesiones.
 *
 * Mismo criterio que GA4: solo en producción, y `NEXT_PUBLIC_CLARITY_ID` lo
 * sobrescribe —con la cadena vacía se apaga, útil en despliegues de preview—.
 * La carga la decide el consentimiento, no esta constante.
 */
export const clarityProjectId =
  process.env.NEXT_PUBLIC_CLARITY_ID ??
  (process.env.NODE_ENV === "production" ? CLARITY_PROJECT_ID : undefined);

/** Token de Cloudflare Web Analytics. Público: viaja en el HTML. */
const CLOUDFLARE_ANALYTICS_TOKEN = "2e2956e508f24cab8bb3f315d00b5620";

/**
 * Recuento de visitas de Cloudflare.
 *
 * A diferencia de GA4 y Clarity, este no queda sujeto al consentimiento: no
 * escribe cookies ni almacenamiento y no identifica a nadie entre visitas, así
 * que no trata datos personales. Es lo que permite saber cuánto tráfico llega
 * también de quien ignora el aviso.
 */
export const cloudflareAnalyticsToken =
  process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN ??
  (process.env.NODE_ENV === "production"
    ? CLOUDFLARE_ANALYTICS_TOKEN
    : undefined);

/**
 * Token de Search Console. Solo hace falta si se verifica con la etiqueta
 * HTML; si se verifica el dominio por DNS, se puede dejar sin definir.
 */
export const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION;
