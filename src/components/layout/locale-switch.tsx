"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { locales, type Locale } from "@/i18n/config";
import { switchLocalePath } from "@/i18n/routing";
import { cn } from "@/lib/utils";

type LocaleSwitchProps = {
  locale: Locale;
  /** Etiqueta accesible del grupo ("Idioma" / "Language"). */
  label: string;
  className?: string;
};

/**
 * Cambio de idioma a la manera de la marca: `ES / EN`, sin desplegable.
 * Con dos idiomas un menú sobra; cuando haya un tercero, aquí es donde
 * conviene volver a un `<select>` o a un menú.
 */
export function LocaleSwitch({ locale, label, className }: LocaleSwitchProps) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={label}
      className={cn("flex items-center gap-1.5 text-label uppercase", className)}
    >
      {locales.map((code, index) => (
        <span key={code} className="flex items-center gap-1.5">
          {index > 0 && (
            <span aria-hidden className="text-ink-muted">
              /
            </span>
          )}
          <Link
            href={switchLocalePath(pathname, code)}
            hrefLang={code}
            aria-current={code === locale ? "true" : undefined}
            className={cn(
              "transition-colors hover:text-accent",
              code === locale ? "text-ink" : "text-ink-muted",
            )}
          >
            {code}
          </Link>
        </span>
      ))}
    </nav>
  );
}
