import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { BalancedProduct } from "@/components/products/balanced-product";
import { getProductBySlug, productHref, products } from "@/content";
import { buildPageMetadata } from "@/lib/seo";
import { asLocale, productName } from "@/lib/site-content";
import type { AppLocale } from "@/i18n/routing";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  const typedLocale = asLocale(locale);

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: productHref(product.slug),
    title: productName(product, typedLocale),
    description:
      product.summary[typedLocale] || productName(product, typedLocale),
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <BalancedProduct locale={asLocale(locale)} product={product} />;
}
