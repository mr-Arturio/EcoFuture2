import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { SiteHome } from "@/components/home/site-home";
import { buildPageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/site-content";
import type { AppLocale } from "@/i18n/routing";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: "/",
    title: t("homeTitle"),
    description: t("homeDescription"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SiteHome locale={asLocale(locale)} />;
}
