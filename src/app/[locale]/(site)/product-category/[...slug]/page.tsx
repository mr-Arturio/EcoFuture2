import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/products/product-card";
import {
  categories,
  categoryHref,
  getCategoryByPath,
  getProductsByCategoryPath,
} from "@/content";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";
import type { Locale } from "@/types/catalogue";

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

  const typedLocale = locale as Locale;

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

  const typedLocale = locale as Locale;
  const t = await getTranslations("catalogue");
  const items = getProductsByCategoryPath(slug);

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-8 px-[var(--space-page)] py-12">
      <div className="flex flex-col gap-3">
        <Link href="/shop/" className="text-sm text-[var(--color-forest)]">
          {t("back")}
        </Link>
        <h1 className="text-3xl font-semibold">{category.name[typedLocale]}</h1>
      </div>
      {items.length === 0 ? (
        <p>{t("empty")}</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
