import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProductBySlug, productHref, products } from "@/content";
import { Link } from "@/i18n/navigation";
import { buildPageMetadata } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";
import type { Locale, ProductConstruction } from "@/types/catalogue";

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

  const typedLocale = locale as Locale;

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: productHref(product.slug),
    title: product.name[typedLocale],
    description: product.summary[typedLocale],
  });
}

function constructionLabel(
  value: ProductConstruction,
  t: Awaited<ReturnType<typeof getTranslations>>,
) {
  if (value === "single-wall") return t("singleWall");
  if (value === "double-wall") return t("doubleWall");
  return t("corrugated");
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

  const typedLocale = locale as Locale;
  const t = await getTranslations("product");
  const catalogue = await getTranslations("catalogue");
  const image = product.images[0];

  return (
    <article className="mx-auto grid max-w-6xl gap-8 px-[var(--space-page)] py-12 lg:grid-cols-2">
      <div className="relative aspect-square rounded-[var(--radius-lg)] bg-white">
        {image ? (
          <Image
            src={image.src}
            alt={product.name[typedLocale]}
            fill
            className="object-contain p-8"
            sizes="(min-width: 1024px) 50vw, 100vw"
            priority
          />
        ) : null}
      </div>
      <div className="flex flex-col gap-4">
        <Link href="/shop/" className="text-sm text-[var(--color-forest)]">
          {catalogue("back")}
        </Link>
        <h1 className="text-3xl font-semibold">{product.name[typedLocale]}</h1>
        <p className="text-[var(--color-muted)]">
          {product.summary[typedLocale]}
        </p>
        {product.volumesMl.length > 0 ? (
          <p>
            <span className="font-medium">{t("volumes")}: </span>
            {product.volumesMl.join(", ")} ml
          </p>
        ) : null}
        {product.construction.length > 0 ? (
          <p>
            <span className="font-medium">{t("construction")}: </span>
            {product.construction
              .map((value) => constructionLabel(value, t))
              .join(", ")}
          </p>
        ) : null}
        {product.specsIncomplete ? (
          <p className="text-sm text-[var(--color-muted)]">
            {catalogue("specsIncomplete")}
          </p>
        ) : null}
      </div>
    </article>
  );
}
