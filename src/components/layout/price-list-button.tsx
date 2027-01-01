import { claims } from "@/lib/site-content";
import { getPriceListHref } from "@/lib/price-list";
import type { Locale } from "@/types/catalogue";

export function PriceListButton({
  locale,
  className = "proto-btn proto-btn-ghost",
}: {
  locale: Locale;
  className?: string;
}) {
  const href = getPriceListHref();
  const label = claims.priceCta[locale];

  if (!href) {
    return (
      <span className={`${className} price-list-pending`} aria-disabled="true">
        {label}
      </span>
    );
  }

  return (
    <a className={className} href={href} download>
      {label}
    </a>
  );
}
