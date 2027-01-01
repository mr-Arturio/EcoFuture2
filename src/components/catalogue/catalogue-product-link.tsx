"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import {
  catalogueReturnFromLocation,
  productHrefWithReturn,
} from "@/lib/catalogue-return";

export function CatalogueProductLink({
  slug,
  returnHref,
  className,
  collections,
  children,
}: {
  slug: string;
  returnHref: string;
  className?: string;
  collections?: string;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const from =
    catalogueReturnFromLocation(pathname, searchParams) ?? returnHref;
  const collection = searchParams.get("collection");
  const hidden = Boolean(
    collection && collections && !collections.split(/\s+/).includes(collection),
  );

  return (
    <Link
      href={productHrefWithReturn(slug, from)}
      className={className}
      data-collections={collections}
      data-product-slug={slug}
      hidden={hidden}
    >
      {children}
    </Link>
  );
}

export function CatalogueProductLinkFallback({
  slug,
  returnHref,
  className,
  collections,
  children,
}: {
  slug: string;
  returnHref: string;
  className?: string;
  collections?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={productHrefWithReturn(slug, returnHref)}
      className={className}
      data-collections={collections}
      data-product-slug={slug}
    >
      {children}
    </Link>
  );
}
