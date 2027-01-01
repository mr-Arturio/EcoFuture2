"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

function activeFilter(requested: string | null, validIds: string[]) {
  return requested && requested !== "all" && validIds.includes(requested)
    ? requested
    : null;
}

function CatalogueProductLinkInner({
  href,
  className,
  children,
  categories,
  collections,
  validIds,
}: {
  href: string;
  className: string;
  children: ReactNode;
  categories?: string;
  collections?: string;
  validIds: string[];
}) {
  const searchParams = useSearchParams();
  const filter = activeFilter(searchParams.get("filter"), validIds);
  const nextHref = filter
    ? `${href}?filter=${encodeURIComponent(filter)}`
    : href;
  const categoryIds = categories?.split(" ").filter(Boolean) ?? [];
  const collectionIds = collections?.split(" ").filter(Boolean) ?? [];
  const hidden = Boolean(
    filter &&
    categories &&
    !categoryIds.includes(filter) &&
    !collectionIds.includes(filter),
  );

  return (
    <Link
      href={nextHref}
      className={className}
      hidden={hidden}
      data-categories={categories}
      data-collections={collections}
    >
      {children}
    </Link>
  );
}

export function CatalogueProductLink(props: {
  href: string;
  className: string;
  children: ReactNode;
  categories?: string;
  collections?: string;
  validIds: string[];
}) {
  return (
    <Suspense
      fallback={
        <Link
          href={props.href}
          className={props.className}
          data-categories={props.categories}
          data-collections={props.collections}
        >
          {props.children}
        </Link>
      }
    >
      <CatalogueProductLinkInner {...props} />
    </Suspense>
  );
}
