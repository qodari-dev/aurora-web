import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import Script from "next/script";

import "../globals.css";

import { Analytics } from "@/components/consent/analytics";
import { ConsentBanner } from "@/components/consent/consent-banner";
import { ConsentProvider } from "@/components/consent/consent-provider";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import {
  clarityProjectId,
  cloudflareAnalyticsToken,
  googleAnalyticsId,
  googleSiteVerification,
  openGraphImage,
  siteUrl,
} from "@/config/site";
import {
  defaultLocale,
  isLocale,
  locales,
  openGraphLocales,
} from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";
import AuroraWidget from "@/components/aurora-widget";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

/* Solo para el bloque de código de «Los datos ya son tuyos». Un peso y el
   subconjunto latino: la pieza está muy por debajo del pliegue, así que no
   compite con la carga inicial. */
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/** Prerenderiza una versión estática de cada idioma. */
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary();
  const { siteName, title, description } = dict.metadata;

  return {
    /* Resuelve las rutas relativas de abajo a URLs absolutas, que es lo que
       exigen los crawlers de redes sociales. */
    metadataBase: siteUrl,
    /* La marca se concatena aquí y no vive en `title`: así la plantilla de
       subpáginas queda «Precios | Aurora» y no arrastra el eslogan entero. */
    title: { default: `${title} | ${siteName}`, template: `%s | ${siteName}` },
    description,

    /* Le dice a Google que ES y EN son traducciones, no contenido duplicado. */
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((code) => [code, `/${code}`])),
        "x-default": `/${defaultLocale}`,
      },
    },

    openGraph: {
      type: "website",
      /* Sin la marca al final: `og:site_name` ya la muestra aparte en la
         tarjeta, y repetirla la deja redundante. */
      siteName,
      title,
      description,
      url: `/${lang}`,
      locale: openGraphLocales[lang],
      alternateLocale: locales
        .filter((code) => code !== lang)
        .map((code) => openGraphLocales[code]),
      images: [{ ...openGraphImage, alt: siteName }],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [openGraphImage.url],
    },

    /* Solo emite la etiqueta si hay token; si se verifica por DNS, sobra. */
    ...(googleSiteVerification && {
      verification: { google: googleSiteVerification },
    }),
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  const dict = await getDictionary();

  return (
    <html
      lang={lang}
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-ink">
        {/* Envuelve toda la página: el banner, el enlace de preferencias del
            footer y la analítica comparten un único estado. */}
        <ConsentProvider>
          <AuroraWidget />
          <SiteHeader locale={lang} />
          <main className="flex-1">{children}</main>
          <SiteFooter locale={lang} />

          <ConsentBanner
            labels={dict.consent}
            policyHref={localizedHref(lang, "/privacidad")}
          />
          <Analytics gaId={googleAnalyticsId} clarityId={clarityProjectId} />
        </ConsentProvider>

        {/* Fuera del `ConsentProvider` a propósito: cuenta visitas de forma
            agregada, sin cookies ni identificadores, así que no depende del
            consentimiento. Es la única métrica que también recoge a quien
            ignora el aviso. */}
        {cloudflareAnalyticsToken && (
          <Script
            id="cloudflare-analytics"
            strategy="afterInteractive"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({
              token: cloudflareAnalyticsToken,
            })}
          />
        )}
      </body>
    </html>
  );
}
