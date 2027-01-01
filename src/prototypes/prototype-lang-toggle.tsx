"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/types/catalogue";

const labels = {
  language: { uk: "Мова", en: "Language" },
} as const;

function localeHref(pathname: string, search: string) {
  return search ? `${pathname}?${search}` : pathname;
}

function LangToggleLinks({ locale, href }: { locale: Locale; href: string }) {
  return (
    <div
      className="proto-lang-toggle"
      role="navigation"
      aria-label={labels.language[locale]}
    >
      <Link
        href={href}
        locale="uk"
        aria-current={locale === "uk" ? "page" : undefined}
      >
        UA
      </Link>
      <Link
        href={href}
        locale="en"
        aria-current={locale === "en" ? "page" : undefined}
      >
        EN
      </Link>
    </div>
  );
}

function PrototypeLangToggleInner({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  return (
    <LangToggleLinks
      locale={locale}
      href={localeHref(pathname, searchParams.toString())}
    />
  );
}

export function PrototypeLangToggle({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  return (
    <Suspense fallback={<LangToggleLinks locale={locale} href={pathname} />}>
      <PrototypeLangToggleInner locale={locale} />
    </Suspense>
  );
}
