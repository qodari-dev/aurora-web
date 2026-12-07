"use client";

import { useEffect, useState } from "react";

import { LocaleSwitch } from "@/components/layout/locale-switch";
import { Button } from "@/components/ui/button";
import { NavLink } from "@/components/ui/nav-link";
import type { Locale } from "@/i18n/config";

type MobileNavProps = {
  items: { label: string; href: string }[];
  cta: { label: string; href: string };
  locale: Locale;
  labels: { open: string; close: string; language: string };
};

export function MobileNav({ items, cta, locale, labels }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Bloquea el scroll de fondo y permite cerrar con Escape.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        aria-label={isOpen ? labels.close : labels.open}
        onClick={() => setIsOpen((open) => !open)}
        className="-mr-2 inline-flex size-11 items-center justify-center text-ink transition-colors hover:text-accent"
      >
        <span aria-hidden className="relative block h-4 w-5">
          <span
            className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-200 ${
              isOpen ? "top-1/2 rotate-45" : "top-0.5"
            }`}
          />
          <span
            className={`absolute left-0 top-1/2 block h-0.5 w-5 -translate-y-1/2 bg-current transition-opacity duration-200 ${
              isOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 block h-0.5 w-5 bg-current transition-transform duration-200 ${
              isOpen ? "top-1/2 -rotate-45" : "bottom-0.5"
            }`}
          />
        </span>
      </button>

      {isOpen && (
        <div
          id="mobile-nav-panel"
          data-theme="universo"
          className="fixed inset-x-0 top-header bottom-0 z-40 overflow-y-auto border-t border-hairline bg-surface px-6 py-8 text-ink"
        >
          <nav className="flex flex-col">
            {items.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-hairline py-4 font-display text-h3 uppercase transition-colors hover:text-accent"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Button
            href={cta.href}
            size="lg"
            className="mt-8 w-full"
            onClick={() => setIsOpen(false)}
          >
            {cta.label}
          </Button>

          <LocaleSwitch
            locale={locale}
            label={labels.language}
            className="mt-8"
          />
        </div>
      )}
    </div>
  );
}
