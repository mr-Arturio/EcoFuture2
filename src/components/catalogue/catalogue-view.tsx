import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import {
  claims,
  getCatalogueCategoryTree,
  getCatalogueCollectionFilters,
  productCountLabel,
  productCue,
  productImage,
  productName,
} from "@/lib/site-content";
import type { Locale, Product } from "@/types/catalogue";
import { ProductPhoto } from "@/components/media/product-photo";
import {
  CatalogueProductLink,
  CatalogueProductLinkFallback,
} from "./catalogue-product-link";
import { CollectionFilterSync } from "./collection-filter-sync";

export function CatalogueView({
  locale,
  products,
  heading,
  returnHref,
  activeCategoryId,
  activeCollectionId,
}: {
  locale: Locale;
  products: Product[];
  heading: string;
  returnHref: string;
  activeCategoryId?: string;
  activeCollectionId?: string;
}) {
  const categoryTree = getCatalogueCategoryTree(locale);
  const collectionFilters = getCatalogueCollectionFilters(locale).filter(
    (item) => item.href.includes("collection="),
  );
  const validCollectionIds = collectionFilters.map((item) => item.id);

  return (
    <section className="balanced-catalogue">
      <div className="balanced-wrap">
        <p className="natural-kicker">{claims.liveHeading[locale]}</p>
        <div className="balanced-catalogue-toolbar">
          <h1>{heading}</h1>
          <p className="balanced-catalogue-count">
            <span data-catalogue-count>{products.length}</span>{" "}
            <span data-catalogue-count-label>
              {productCountLabel(products.length, locale)}
            </span>
          </p>
        </div>
        <div className="balanced-catalogue-layout">
          <aside className="balanced-filter-rail catalogue-tree">
            <div className="balanced-filter-group">
              <p className="balanced-filter-label">
                {locale === "uk" ? "Категорії" : "Categories"}
              </p>
              <nav
                className="catalogue-tree-list"
                aria-label={locale === "uk" ? "Категорії" : "Categories"}
              >
                <Link
                  href="/shop/"
                  className="catalogue-tree-link"
                  aria-current={
                    !activeCategoryId && !activeCollectionId
                      ? "page"
                      : undefined
                  }
                >
                  <span>{locale === "uk" ? "Усі" : "All"}</span>
                </Link>
                {categoryTree.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`catalogue-tree-link${item.nested ? " is-nested" : ""}`}
                    aria-current={
                      activeCategoryId === item.id ? "page" : undefined
                    }
                  >
                    <span>{item.label}</span>
                    <span className="catalogue-tree-count">{item.count}</span>
                  </Link>
                ))}
              </nav>
            </div>
            <div className="balanced-filter-group">
              <p className="balanced-filter-label">
                {locale === "uk" ? "Колекції" : "Collections"}
              </p>
              <nav
                className="catalogue-tree-list"
                aria-label={locale === "uk" ? "Колекції" : "Collections"}
              >
                {collectionFilters.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="catalogue-tree-link"
                    data-collection-id={item.id}
                    aria-current={
                      activeCollectionId === item.id ? "page" : undefined
                    }
                  >
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
          </aside>
          <div>
            <p
              className="balanced-empty"
              data-catalogue-empty
              hidden={products.length > 0}
            >
              {locale === "uk"
                ? "За цим фільтром товарів немає."
                : "No products match this filter."}
            </p>
            <div className="balanced-grid">
              <Suspense
                fallback={products.map((product) => (
                  <CatalogueProductLinkFallback
                    key={product.id}
                    slug={product.slug}
                    returnHref={returnHref}
                    className="balanced-card"
                    collections={product.collectionIds.join(" ")}
                  >
                    <div className="balanced-card-photo">
                      <ProductPhoto
                        src={productImage(product)}
                        alt={productName(product, locale)}
                        sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                      />
                    </div>
                    <span className="balanced-card-cue">
                      {productCue(product, locale)}
                    </span>
                    <strong>{productName(product, locale)}</strong>
                  </CatalogueProductLinkFallback>
                ))}
              >
                {products.map((product) => (
                  <CatalogueProductLink
                    key={product.id}
                    slug={product.slug}
                    returnHref={returnHref}
                    className="balanced-card"
                    collections={product.collectionIds.join(" ")}
                  >
                    <div className="balanced-card-photo">
                      <ProductPhoto
                        src={productImage(product)}
                        alt={productName(product, locale)}
                        sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                      />
                    </div>
                    <span className="balanced-card-cue">
                      {productCue(product, locale)}
                    </span>
                    <strong>{productName(product, locale)}</strong>
                  </CatalogueProductLink>
                ))}
              </Suspense>
            </div>
          </div>
        </div>
        <Suspense fallback={null}>
          <CollectionFilterSync validIds={validCollectionIds} />
        </Suspense>
      </div>
    </section>
  );
}
