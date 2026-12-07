import { HeaderShell } from "@/components/layout/header-shell";
import { LocaleSwitch } from "@/components/layout/locale-switch";
import { MobileNav } from "@/components/layout/mobile-nav";
import { WhatsappIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { NavLink } from "@/components/ui/nav-link";
import { headerCta, mainNav, whatsappHref } from "@/config/navigation";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { localizedHref } from "@/i18n/routing";

export async function SiteHeader({ locale }: { locale: Locale }) {
  const dict = await getDictionary();

  const items = mainNav.map((item) => ({
    label: dict.nav[item.labelKey],
    href: localizedHref(locale, item.href),
  }));

  const cta = {
    label: dict.nav[headerCta.labelKey],
    href: localizedHref(locale, headerCta.href),
  };

  /* Los dos canales de entrada, de menos a más compromiso: escribir por
     WhatsApp es inmediato y anónimo; agendar un demo es ponerle fecha. Por
     eso el turquesa se lo queda el segundo y WhatsApp va en contorno. */
  const whatsapp = {
    label: dict.nav.whatsapp,
    href: whatsappHref,
  };

  return (
    <HeaderShell>
      <Container className="flex h-header items-center justify-between gap-6">
        <Logo locale={locale} label={dict.nav.home} className="h-6" />

        {/* `xl` y no `lg`: medido en el navegador, a 1024px las cinco
            etiquetas más el logo, el selector de idioma y el CTA suman unos
            1050px y el botón se sale del contenedor. Hasta 1279px manda el
            menú desplegable. */}
        <nav
          aria-label={dict.metadata.siteName}
          className="hidden items-center gap-8 xl:flex"
        >
          {items.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              className="text-label whitespace-nowrap uppercase transition-colors hover:text-accent"
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3 lg:gap-4">
          <LocaleSwitch
            locale={locale}
            label={dict.nav.language}
            className="hidden sm:flex"
          />

          <Button
            href={whatsapp.href}
            variant="outline"
            className="hidden whitespace-nowrap xl:inline-flex"
          >
            <WhatsappIcon className="size-4 text-accent" />
            {whatsapp.label}
          </Button>

          <Button
            href={cta.href}
            className="hidden whitespace-nowrap xl:inline-flex"
          >
            {cta.label}
          </Button>

          <MobileNav
            items={items}
            cta={cta}
            whatsapp={whatsapp}
            locale={locale}
            labels={{
              open: dict.nav.openMenu,
              close: dict.nav.closeMenu,
              language: dict.nav.language,
            }}
          />
        </div>
      </Container>
    </HeaderShell>
  );
}
