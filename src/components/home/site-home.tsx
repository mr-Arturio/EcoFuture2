import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { company } from "@/content/company";
import { productHref } from "@/content";
import {
  HOME_BENEFITS,
  HOME_CATEGORY_CARDS,
  HOME_COLLECTION_CARDS,
  PARTNER_LOGOS,
  claims,
  getSharedProducts,
  homeContent,
  productImage,
  productName,
  productTone,
} from "@/lib/site-content";
import type { Locale } from "@/types/catalogue";
import { PriceListButton } from "@/components/layout/price-list-button";
import { ProductPhoto } from "@/components/media/product-photo";

export function SiteHome({ locale }: { locale: Locale }) {
  const featured = getSharedProducts().slice(0, 3);

  return (
    <>
      <section className="site-hero-band proto-enter">
        <div className="balanced-wrap site-hero">
          <div className="site-hero-copy">
            <h1>{claims.liveHeading[locale]}</h1>
            <div className="proto-actions">
              <Link className="proto-btn proto-btn-forest" href="/contact/">
                {homeContent.heroCta[locale]}
              </Link>
              <PriceListButton
                locale={locale}
                className="proto-btn proto-btn-ochre"
              />
            </div>
          </div>
          <div className="balanced-stack">
            {featured.map((product) => (
              <Link
                key={product.id}
                href={productHref(product.slug)}
                className={`balanced-stack-card tone-${productTone(product)}`}
                aria-label={productName(product, locale)}
              >
                <ProductPhoto
                  src={productImage(product)}
                  alt={productName(product, locale)}
                  sizes="(min-width: 768px) 28vw, 62vw"
                  priority
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="site-benefits">
        <div className="balanced-wrap site-benefit-grid">
          {HOME_BENEFITS.map((item) => (
            <article key={item.title.uk} className="site-benefit-card">
              <h2>{item.title[locale]}</h2>
              <p>{item.text[locale]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="site-section">
        <div className="balanced-wrap site-category-grid">
          {HOME_CATEGORY_CARDS.map((card) => (
            <article key={card.id} className="site-media-card">
              <Link href={card.href} className="site-media-photo">
                <Image
                  src={card.image}
                  alt={card.title[locale]}
                  fill
                  sizes="(min-width: 768px) 30vw, 92vw"
                />
              </Link>
              <h2>{card.title[locale]}</h2>
              <p>{card.text[locale]}</p>
              <Link className="site-text-link" href={card.href}>
                {homeContent.view[locale]}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="site-section site-section-muted">
        <div className="balanced-wrap">
          <h2 className="site-section-title">
            {homeContent.newProducts[locale]}
          </h2>
          <p className="site-section-lead">
            {homeContent.newProductsLead[locale]}
          </p>
          <div className="site-collection-grid">
            {HOME_COLLECTION_CARDS.map((card) => (
              <article key={card.id} className="site-media-card">
                <Link href={card.href} className="site-media-photo">
                  <Image
                    src={card.image}
                    alt={card.title[locale]}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 92vw"
                  />
                </Link>
                <h2>{card.title[locale]}</h2>
                <p>{card.text[locale]}</p>
                <Link className="site-text-link" href={card.href}>
                  {homeContent.view[locale]}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-order-band">
        <div className="balanced-wrap site-order">
          <div>
            <h2>{homeContent.orderTitle[locale]}</h2>
            <p>
              <a className="site-order-phone" href={company.phoneHref}>
                {company.phoneDisplay}
              </a>
            </p>
            <PriceListButton
              locale={locale}
              className="proto-btn proto-btn-ochre"
            />
          </div>
          <div>
            <h2>{claims.quality[locale]}</h2>
            <p>{homeContent.qualityLead[locale]}</p>
          </div>
        </div>
      </section>

      <section id="about" className="site-section">
        <div className="balanced-wrap site-about">
          <div>
            <p className="natural-kicker">{claims.aboutTitle[locale]}</p>
            <h2>{claims.aboutLead[locale]}</h2>
            <div className="site-about-copy">
              <p className="site-about-offer">{claims.aboutOffer[locale]}</p>
              <p>{claims.aboutWarehouse[locale]}</p>
              <h3>{claims.aboutCupsTitle[locale]}</h3>
              <p>{claims.aboutCups[locale]}</p>
              <ul className="site-about-points">
                {claims.aboutPoints[locale].map((point) => (
                  <li key={point.label}>
                    <strong>{point.label}</strong>
                    {" — "}
                    {point.text}
                  </li>
                ))}
              </ul>
              <p className="site-about-close">{claims.aboutClose[locale]}</p>
            </div>
          </div>
          <div className="site-about-media">
            <Image
              src={
                locale === "uk"
                  ? "/home/about-benefits-uk.png"
                  : "/home/about-benefits-en.png"
              }
              alt={
                locale === "uk"
                  ? "Герметичність, гарячі чи холодні напої, без BPA, екологічний"
                  : "Leak proof, hot or cold drinks, BPA free, eco-friendly"
              }
              width={2048}
              height={2048}
              sizes="(min-width: 768px) 28vw, 80vw"
            />
          </div>
        </div>
      </section>

      <section className="site-section site-section-muted">
        <div className="balanced-wrap">
          <h2 className="site-section-title">{claims.partners[locale]}</h2>
          <p className="site-section-lead">{claims.partnersLead[locale]}</p>
          <div className="partner-row">
            {PARTNER_LOGOS.map((logo) => (
              // Live partner marks include SVG files that next/image does not serve.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={logo.src}
                src={logo.src}
                alt={logo.alt}
                width={88}
                height={88}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="site-section">
        <div className="balanced-wrap site-contact-grid">
          <div>
            <h2 className="site-section-title">
              {homeContent.contactsTitle[locale]}
            </h2>
            <dl className="site-contact-list">
              <div>
                <dt>{locale === "uk" ? "Адреса" : "Address"}</dt>
                <dd>{company.address[locale]}</dd>
              </div>
              <div>
                <dt>{locale === "uk" ? "Телефон" : "Phone"}</dt>
                <dd>
                  <a href={company.phoneHref}>{company.phoneDisplay}</a>
                </dd>
              </div>
              <div>
                <dt>{locale === "uk" ? "Електронна пошта" : "Email"}</dt>
                <dd>
                  <a href={`mailto:${company.email}`}>{company.email}</a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="site-map-card">
            <h2>{homeContent.findUs[locale]}</h2>
            <p>{company.address[locale]}</p>
            <a
              className="proto-btn proto-btn-forest"
              href={company.mapUrl}
              rel="noreferrer"
            >
              {homeContent.mapCta[locale]}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
