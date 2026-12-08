import { Mail } from "lucide-react";

import { CookiePreferencesLink } from "@/components/consent/cookie-preferences-link";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { LinkedinIcon, WhatsappIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/container";
import { AuroraLogo } from "@/components/ui/logo";
import { NavLink } from "@/components/ui/nav-link";
import { PixelMotif } from "@/components/ui/pixel-motif";
import {
  adoptionNav,
  contactEmail,
  legalLinks,
  platformNav,
  socialLinks,
  whatsappHref,
  whatsappNumber,
  type NavItem,
} from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

const socialIcons = {
  linkedin: LinkedinIcon,
  whatsapp: WhatsappIcon,
} as const;

/**
 * Pie de página con la estructura del membrete de la marca: identidad y
 * contacto a la izquierda, el mapa del sitio en columnas, y abajo el motivo
 * de píxeles frente al aviso legal.
 */
export async function SiteFooter({ locale }: { locale: Locale }) {
  const dict = await getDictionary();
  const t = dict.footer;

  const toLinks = (items: NavItem[]) =>
    items.map((item) => ({
      label: dict.nav[item.labelKey],
      href: localizedHref(locale, item.href),
    }));

  const columns = [
    { title: t.platform, links: toLinks(platformNav) },
    { title: t.adoption, links: toLinks(adoptionNav) },
  ];

  return (
    <footer
      data-theme="universo"
      className="border-t border-hairline bg-surface text-ink"
    >
      <Container className="flex flex-col gap-14 pt-16 pb-10">
        <div className="flex flex-wrap gap-12">
          <div className="flex flex-[2_1_20rem] flex-col items-start gap-5">
            <AuroraLogo className="h-7" title={dict.metadata.siteName} />

            <p className="max-w-sm text-body-sm text-ink-muted">{t.tagline}</p>

            {/*
              Barra de contacto del membrete: una línea turquesa debajo. Dos
              canales por los que escribir, y no el dominio del propio sitio
              —el membrete lo lleva porque se imprime; aquí ya estás dentro—.
            */}
            <div className="flex flex-wrap items-center gap-6 border-b border-rule pb-2 text-label">
              <a
                href={`mailto:${contactEmail}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <Mail aria-hidden className="size-4 text-accent" />
                {contactEmail}
              </a>
              <NavLink
                href={whatsappHref}
                className="inline-flex items-center gap-2 transition-colors hover:text-accent"
              >
                <WhatsappIcon aria-hidden className="size-4 text-accent" />
                {whatsappNumber}
              </NavLink>
            </div>

            <ul className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.icon];

                return (
                  <li key={social.label}>
                    <NavLink
                      href={social.href}
                      aria-label={social.label}
                      className="inline-flex size-9 items-center justify-center rounded-sm border border-hairline transition-colors hover:border-accent hover:text-accent"
                    >
                      <Icon className="size-4" />
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </div>

          {columns.map((column) => (
            <nav
              key={column.title}
              aria-label={column.title}
              className="flex flex-1 basis-40 flex-col gap-3.5"
            >
              <p className="text-caption uppercase text-accent">
                / {column.title}
              </p>
              {column.links.map((link) => (
                <NavLink
                  key={`${column.title}-${link.href}-${link.label}`}
                  href={link.href}
                  className="text-body-sm text-ink transition-colors hover:text-accent"
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          ))}

          <nav
            aria-label={t.legal}
            className="flex flex-1 basis-40 flex-col items-start gap-3.5"
          >
            <p className="text-caption uppercase text-accent">/ {t.legal}</p>
            {toLinks(legalLinks).map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                className="text-body-sm text-ink transition-colors hover:text-accent"
              >
                {link.label}
              </NavLink>
            ))}
            <CookiePreferencesLink
              label={dict.consent.preferences}
              className="text-left text-body-sm text-ink transition-colors hover:text-accent"
            />
          </nav>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <PixelMotif />

          <div className="flex flex-wrap items-center gap-6">
            <p className="text-caption uppercase text-ink-muted">
              {t.copyright.replace("{year}", String(new Date().getFullYear()))}
            </p>
            <LocaleSwitch locale={locale} label={dict.nav.language} />
          </div>
        </div>
      </Container>
    </footer>
  );
}
