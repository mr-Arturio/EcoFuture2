import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import { company } from "@/content/company";
import {
  constructionLabel,
  getProductCategoryLinks,
  getRelatedProducts,
  homeContent,
  productImage,
  productName,
  usableSummary,
} from "@/lib/site-content";
import type { Locale, Product } from "@/types/catalogue";
import { PriceListButton } from "@/components/layout/price-list-button";
import { ProductPhoto } from "@/components/media/product-photo";
import { ProductBackLink } from "./product-back-link";
import { ProductGallery } from "./product-gallery";
import {
  RelatedProductLink,
  RelatedProductLinkFallback,
} from "./related-product-link";

export function BalancedProduct({
  locale,
  product,
}: {
  locale: Locale;
  product: Product;
}) {
  const summary = usableSummary(product, locale);
  const images = product.images.map((image) => image.src).filter(Boolean);
  const categories = getProductCategoryLinks(product, locale);
  const related = getRelatedProducts(product);

  return (
    <>
      <article className="balanced-product balanced-wrap">
        <ProductGallery images={images} alt={productName(product, locale)} />
        <div className="balanced-panel">
          <ProductBackLink locale={locale} />
          {categories.length > 0 ? (
            <p className="site-product-categories">
              {categories.map((category, index) => (
                <span key={category.id}>
                  {index > 0 ? ", " : null}
                  <Link href={category.href}>{category.label}</Link>
                </span>
              ))}
            </p>
          ) : null}
          <h1>{productName(product, locale)}</h1>
          <div className="balanced-specs">
            {summary ? <p>{summary}</p> : null}
            {!summary && product.volumesMl.length > 0 ? (
              <p>
                <span>{locale === "uk" ? "Розміри" : "Sizes"}</span>
                {product.volumesMl.join(locale === "uk" ? "мл, " : " ml, ")}
                {locale === "uk" ? "мл" : " ml"}
              </p>
            ) : null}
            {product.construction.length > 0 ? (
              <p>
                <span>{locale === "uk" ? "Конструкція" : "Construction"}</span>
                {product.construction
                  .map((item) => constructionLabel(locale, item))
                  .join(", ")}
              </p>
            ) : null}
            {product.specsIncomplete ? (
              <p className="balanced-specs-note">
                {locale === "uk"
                  ? "Характеристики потребують підтвердження."
                  : "Specifications need confirmation."}
              </p>
            ) : null}
          </div>
          <div className="balanced-product-actions">
            <p className="site-order-line">
              {locale === "uk" ? "Для замовлення:" : "To order:"}{" "}
              <a className="balanced-product-phone" href={company.phoneHref}>
                {company.phoneDisplay}
              </a>
            </p>
            <PriceListButton
              locale={locale}
              className="proto-btn proto-btn-ochre"
            />
            <Link className="proto-btn proto-btn-forest" href="/contact/">
              {locale === "uk" ? "Зв’язатися" : "Contact"}
            </Link>
          </div>
        </div>
      </article>
      {related.length > 0 ? (
        <section className="site-section">
          <div className="balanced-wrap">
            <h2 className="site-section-title">
              {homeContent.related[locale]}
            </h2>
            <div className="site-product-row">
              <Suspense
                fallback={related.map((item) => (
                  <RelatedProductLinkFallback
                    key={item.id}
                    slug={item.slug}
                    className="balanced-card"
                  >
                    <div className="balanced-card-photo">
                      <ProductPhoto
                        src={productImage(item)}
                        alt={productName(item, locale)}
                        sizes="(min-width: 768px) 22vw, 45vw"
                      />
                    </div>
                    <strong>{productName(item, locale)}</strong>
                  </RelatedProductLinkFallback>
                ))}
              >
                {related.map((item) => (
                  <RelatedProductLink
                    key={item.id}
                    slug={item.slug}
                    className="balanced-card"
                  >
                    <div className="balanced-card-photo">
                      <ProductPhoto
                        src={productImage(item)}
                        alt={productName(item, locale)}
                        sizes="(min-width: 768px) 22vw, 45vw"
                      />
                    </div>
                    <strong>{productName(item, locale)}</strong>
                  </RelatedProductLink>
                ))}
              </Suspense>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}
