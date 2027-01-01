import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { CatalogueView } from "@/components/catalogue/catalogue-view";
import {
  categories,
  categoryHref,
  getCategoryByPath,
  getProductsByCategoryPath,
} from "@/content";
import { buildPageMetadata } from "@/lib/seo";
import { asLocale } from "@/lib/site-content";
import type { AppLocale } from "@/i18n/routing";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.path }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  const category = getCategoryByPath(slug);

  if (!category) {
    return {};
  }

  const typedLocale = asLocale(locale);

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: categoryHref(category.path),
    title: category.name[typedLocale],
    description: category.name[typedLocale],
  });
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const category = getCategoryByPath(slug);

  if (!category) {
    notFound();
  }

  const typedLocale = asLocale(locale);
  const items = getProductsByCategoryPath(slug);
  const activeCollectionId =
    category.id === "collection-emotions"
      ? "emotions"
      : category.id === "collection-easter"
        ? "easter"
        : undefined;

  return (
    <CatalogueView
      locale={typedLocale}
      products={items}
      heading={category.name[typedLocale]}
      returnHref={categoryHref(category.path)}
      activeCategoryId={category.id}
      activeCollectionId={activeCollectionId}
    />
  );
}
