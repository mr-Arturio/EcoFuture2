import { getPathname } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";
import { getSiteUrl, isIndexingEnabled } from "@/lib/site";
import type { Metadata } from "next";

function withTrailingSlash(pathname: string) {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function localizedPath(href: string, locale: AppLocale) {
  return withTrailingSlash(getPathname({ href, locale }));
}

export function absoluteUrl(pathname: string) {
  return new URL(pathname, getSiteUrl()).toString();
}

export function buildAlternates(href: string, locale: AppLocale) {
  const languages: Record<string, string> = {};

  for (const available of routing.locales) {
    languages[available] = localizedPath(href, available);
  }

  languages["x-default"] = localizedPath(href, routing.defaultLocale);

  return {
    canonical: localizedPath(href, locale),
    languages,
  };
}

export function buildPageMetadata({
  locale,
  href,
  title,
  description,
}: {
  locale: AppLocale;
  href: string;
  title: string;
  description: string;
}): Metadata {
  const alternates = buildAlternates(href, locale);
  const url = absoluteUrl(alternates.canonical);

  return {
    metadataBase: new URL(getSiteUrl()),
    title,
    description,
    alternates,
    robots: isIndexingEnabled()
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title,
      description,
      url,
      locale: locale === "uk" ? "uk_UA" : "en_US",
      siteName: "EcoFuture",
      type: "website",
    },
  };
}
