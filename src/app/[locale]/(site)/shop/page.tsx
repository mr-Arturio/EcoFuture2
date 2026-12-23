import { getTranslations, setRequestLocale } from "next-intl/server";
import { ProductCard } from "@/components/products/product-card";
import { categories, categoryHref, products } from "@/content";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";
import type { Locale } from "@/types/catalogue";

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
  const typedLocale = locale as Locale;

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-8 px-[var(--space-page)] py-12">
      <div className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold">{t("heading")}</h1>
        <p className="max-w-2xl text-[var(--color-muted)]">{t("intro")}</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={categoryHref(category.path)}
              className="inline-flex rounded-full border border-[var(--color-border)] bg-white px-3 py-1 text-sm no-underline"
            >
              {category.name[typedLocale]}
            </Link>
          </li>
        ))}
      </ul>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
