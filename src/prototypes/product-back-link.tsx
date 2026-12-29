"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/types/catalogue";
import { prototypeCatalogue } from "./model";

const labels = {
  uk: "Каталог продукції",
  en: "Product Catalogue",
} as const;

function ProductBackLinkInner({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const filter = searchParams.get("filter");
  const href =
    filter && /^[a-z0-9-]+$/.test(filter)
      ? `${prototypeCatalogue("balanced")}?filter=${encodeURIComponent(filter)}`
      : prototypeCatalogue("balanced");

  return (
    <Link className="balanced-back" href={href}>
      {labels[locale]}
    </Link>
  );
}

export function ProductBackLink({ locale }: { locale: Locale }) {
  return (
    <Suspense
      fallback={
        <Link className="balanced-back" href={prototypeCatalogue("balanced")}>
          {labels[locale]}
        </Link>
      }
    >
      <ProductBackLinkInner locale={locale} />
    </Suspense>
  );
}
