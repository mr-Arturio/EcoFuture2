import { getTranslations, setRequestLocale } from "next-intl/server";
import { CatalogueView } from "@/components/catalogue/catalogue-view";
import { products } from "@/content";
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
    href: "/shop/",
    title: t("catalogueTitle"),
    description: t("catalogueDescription"),
  });
}

export default async function ShopPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("catalogue");

  return (
    <CatalogueView
      locale={asLocale(locale)}
      products={products}
      heading={t("heading")}
      returnHref="/shop/"
    />
  );
}
