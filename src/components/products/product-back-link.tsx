"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Link } from "@/i18n/navigation";
import { safeCatalogueReturn } from "@/lib/catalogue-return";
import type { Locale } from "@/types/catalogue";

function backLabel(locale: Locale) {
  return locale === "uk" ? "Назад до каталогу" : "Back to catalogue";
}

function ProductBackLinkInner({ locale }: { locale: Locale }) {
  const searchParams = useSearchParams();
  const href = safeCatalogueReturn(searchParams.get("from")) ?? "/shop/";

  return (
    <Link className="balanced-back" href={href}>
      {backLabel(locale)}
    </Link>
  );
}

export function ProductBackLink({ locale }: { locale: Locale }) {
  return (
    <Suspense
      fallback={
        <Link className="balanced-back" href="/shop/">
          {backLabel(locale)}
        </Link>
      }
    >
      <ProductBackLinkInner locale={locale} />
    </Suspense>
  );
}
