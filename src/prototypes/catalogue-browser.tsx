import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale, Product } from "@/types/catalogue";
import { CatalogueFilterSync } from "./catalogue-filter-sync";
import { CatalogueProductLink } from "./catalogue-product-link";
import {
  productImage,
  productTone,
  prototypeCatalogue,
  prototypeProduct,
} from "./model";

export type CatalogueFilter = {
  id: string;
  label: string;
};

function filterHref(id: string) {
  const path = prototypeCatalogue("balanced");
  return id === "all" ? path : `${path}?filter=${id}`;
}

function FilterRow({
  locale,
  label,
  filters,
  includeAll = false,
}: {
  locale: Locale;
  label: string;
  filters: CatalogueFilter[];
  includeAll?: boolean;
}) {
  return (
    <div className="balanced-filter-group">
      <p className="balanced-filter-label">{label}</p>
      <div className="balanced-filter-row" role="navigation" aria-label={label}>
        {includeAll ? (
          <Link
            href={filterHref("all")}
            className="balanced-filter"
            data-filter-id="all"
            aria-current="page"
            scroll={false}
          >
            {locale === "uk" ? "Усі" : "All"}
          </Link>
        ) : null}
        {filters.map((item) => (
          <Link
            key={item.id}
            href={filterHref(item.id)}
            className="balanced-filter"
            data-filter-id={item.id}
            scroll={false}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

export function CatalogueBrowser({
  locale,
  products,
  categoryFilters,
  collectionFilters,
  featured,
}: {
  locale: Locale;
  products: Product[];
  categoryFilters: CatalogueFilter[];
  collectionFilters: CatalogueFilter[];
  featured?: ReactNode;
}) {
  const validIds = [
    "all",
    ...categoryFilters.map((item) => item.id),
    ...collectionFilters.map((item) => item.id),
  ];

  const preload = `(function(){try{var ids=${JSON.stringify(validIds)};var f=new URLSearchParams(location.search).get("filter");if(!f||f==="all"||ids.indexOf(f)===-1||!/^[a-z0-9-]+$/.test(f))return;var s=document.createElement("style");s.id="balanced-filter-preload";s.textContent=".balanced-mosaic-slot{display:none!important}.balanced-card[data-categories]:not([data-categories~="+f+"]):not([data-collections~="+f+"]){display:none!important}";document.head.appendChild(s);}catch(e){}})();`;

  return (
    <div className="balanced-catalogue-browser" data-filter="all">
      <script dangerouslySetInnerHTML={{ __html: preload }} />
      {featured ? <div className="balanced-mosaic-slot">{featured}</div> : null}
      <div className="balanced-filter-groups">
        <FilterRow
          locale={locale}
          label={locale === "uk" ? "Категорії" : "Categories"}
          filters={categoryFilters}
          includeAll
        />
        <FilterRow
          locale={locale}
          label={locale === "uk" ? "Колекції" : "Collections"}
          filters={collectionFilters}
        />
      </div>
      <p className="balanced-empty" hidden>
        {locale === "uk"
          ? "За цим фільтром товарів немає."
          : "No products match this filter."}
      </p>
      <div className="balanced-grid">
        {products.map((product) => (
          <CatalogueProductLink
            key={product.id}
            href={prototypeProduct("balanced", product.slug)}
            className={`balanced-card tone-${productTone(product)}`}
            categories={product.categoryIds.join(" ")}
            collections={product.collectionIds.join(" ")}
            validIds={validIds}
          >
            <div className="balanced-card-photo">
              <Image
                src={productImage(product)}
                alt=""
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 45vw"
                className="object-contain p-3"
              />
            </div>
            <strong>{product.name[locale]}</strong>
          </CatalogueProductLink>
        ))}
      </div>
      <CatalogueFilterSync validIds={validIds} />
    </div>
  );
}
