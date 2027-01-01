"use client";

import type { ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { productHref } from "@/content";
import { productHrefWithReturn } from "@/lib/catalogue-return";

export function RelatedProductLink({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: ReactNode;
}) {
  const searchParams = useSearchParams();

  return (
    <Link
      href={productHrefWithReturn(slug, searchParams.get("from"))}
      className={className}
      data-product-slug={slug}
    >
      {children}
    </Link>
  );
}

export function RelatedProductLinkFallback({
  slug,
  className,
  children,
}: {
  slug: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={productHref(slug)}
      className={className}
      data-product-slug={slug}
    >
      {children}
    </Link>
  );
}
