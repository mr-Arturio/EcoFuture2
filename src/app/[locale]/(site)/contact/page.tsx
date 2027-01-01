import { getTranslations, setRequestLocale } from "next-intl/server";
import { company } from "@/content/company";
import { asLocale, claims, homeContent } from "@/lib/site-content";
import { buildPageMetadata } from "@/lib/seo";
import type { AppLocale } from "@/i18n/routing";
import { PriceListButton } from "@/components/layout/price-list-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return buildPageMetadata({
    locale: locale as AppLocale,
    href: "/contact/",
    title: t("contactTitle"),
    description: t("contactDescription"),
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const typedLocale = asLocale(locale);

  return (
    <section className="balanced-contact-page">
      <div className="balanced-wrap">
        <p className="natural-kicker">{claims.contactCta[typedLocale]}</p>
        <h1>{t("heading")}</h1>
        <p>{t("intro")}</p>
        <div className="site-contact-grid">
          <div className="balanced-panel balanced-contact-card">
            <p>
              <strong>{company.brand}</strong>
              <br />
              {company.legalName}
            </p>
            <p>
              {t("phone")}
              <br />
              <a className="balanced-product-phone" href={company.phoneHref}>
                {company.phoneDisplay}
              </a>
              <br />
              <a
                className="balanced-product-phone"
                href={company.phoneSecondaryHref}
              >
                {company.phoneSecondaryDisplay}
              </a>
            </p>
            <p>
              {t("email")}
              <br />
              <a
                className="balanced-product-phone"
                href={`mailto:${company.email}`}
              >
                {company.email}
              </a>
            </p>
            <p>
              {t("address")}
              <br />
              <a
                className="balanced-product-phone"
                href={company.mapUrl}
                rel="noreferrer"
              >
                {company.address[typedLocale]}
              </a>
            </p>
            <p>
              {t("hours")}
              <br />
              {company.hours[typedLocale][0]}
              <br />
              {company.hours[typedLocale][1]}
            </p>
            <PriceListButton
              locale={typedLocale}
              className="proto-btn proto-btn-forest"
            />
          </div>
          <div className="site-map-card">
            <h2>{homeContent.findUs[typedLocale]}</h2>
            <p>{company.address[typedLocale]}</p>
            <a
              className="proto-btn proto-btn-ochre"
              href={company.mapUrl}
              rel="noreferrer"
            >
              {homeContent.mapCta[typedLocale]}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
