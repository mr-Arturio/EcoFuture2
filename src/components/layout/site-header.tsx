import { getLocale } from "next-intl/server";
import { asLocale } from "@/lib/site-content";
import { PriceListButton } from "./price-list-button";
import { SiteHeaderClient } from "./site-header-client";

export async function SiteHeader() {
  const locale = asLocale(await getLocale());
  return (
    <SiteHeaderClient
      locale={locale}
      priceAction={
        <PriceListButton
          locale={locale}
          className="proto-btn proto-btn-ghost site-price-link"
        />
      }
      mobilePriceAction={
        <PriceListButton
          locale={locale}
          className="proto-btn proto-btn-ghost"
        />
      }
    />
  );
}
