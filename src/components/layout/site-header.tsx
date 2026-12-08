import { HeaderShell } from "@/components/layout/header-shell";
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

  const whatsapp = {
    label: dict.nav.whatsapp,
    href: whatsappHref,
  };

  return (
    <HeaderShell>
      <Container className="flex h-header items-center justify-between gap-6">
        <Logo locale={locale} label={dict.nav.home} className="h-6" />

        {/* Sin el selector de idioma el header cabe de nuevo a 1024px: cuatro
            etiquetas, el CTA y el cuadro de WhatsApp suman unos 830px de los
            976 disponibles. Por debajo manda el menú desplegable. */}
        <nav
          aria-label={dict.metadata.siteName}
          className="hidden items-center gap-8 lg:flex"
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

        <div className="flex items-center gap-3">
          {/* Agendar es la acción que la página persigue, así que se queda el
              turquesa y va primero. WhatsApp viene detrás, reducido a su
              símbolo: es el canal de siempre, no hace falta anunciarlo con
              palabras y así no hay dos cajas compitiendo por la mirada. El
              glifo entra en blanco y se vuelve turquesa al pasar por encima,
              junto con el contorno. */}
          <Button
            href={cta.href}
            className="hidden whitespace-nowrap lg:inline-flex"
          >
            {cta.label}
          </Button>

          <Button
            href={whatsapp.href}
            variant="outline"
            aria-label={whatsapp.label}
            title={whatsapp.label}
            className="hidden size-12 border-hairline px-0 lg:inline-flex"
          >
            <WhatsappIcon className="size-5" />
          </Button>

          <MobileNav
            items={items}
            cta={cta}
            whatsapp={whatsapp}
            labels={{ open: dict.nav.openMenu, close: dict.nav.closeMenu }}
          />
        </div>
      </Container>
    </HeaderShell>
  );
}
