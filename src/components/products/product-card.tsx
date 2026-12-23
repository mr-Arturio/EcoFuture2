import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { productHref } from "@/content";
import type { Locale, Product } from "@/types/catalogue";

export async function ProductCard({ product }: { product: Product }) {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("catalogue");
  const image = product.images[0];

  return (
    <article className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white shadow-[var(--shadow-soft)]">
      {image ? (
        <div className="relative aspect-square bg-[var(--color-ivory)]">
          <Image
            src={image.src}
            alt={product.name[locale]}
            fill
            className="object-contain p-4"
            sizes="(min-width: 1024px) 25vw, 50vw"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h2 className="text-base font-semibold">
          <Link href={productHref(product.slug)}>{product.name[locale]}</Link>
        </h2>
        <p className="text-sm text-[var(--color-muted)]">
          {product.summary[locale]}
        </p>
        {product.specsIncomplete ? (
          <p className="text-xs text-[var(--color-muted)]">
            {t("specsIncomplete")}
          </p>
        ) : null}
      </div>
    </article>
  );
}
