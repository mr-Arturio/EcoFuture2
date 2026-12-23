"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export function LanguageSwitcher() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div
      className="flex items-center gap-2 text-sm"
      role="navigation"
      aria-label={t("language")}
    >
      {routing.locales.map((available) => (
        <Link
          key={available}
          href={pathname}
          locale={available}
          aria-current={available === locale ? "page" : undefined}
          className={
            available === locale
              ? "font-semibold text-[var(--color-forest)]"
              : "text-[var(--color-muted)]"
          }
        >
          {t(available)}
        </Link>
      ))}
    </div>
  );
}
