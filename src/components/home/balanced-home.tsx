import { Link } from "@/i18n/navigation";
import { productHref } from "@/content";
import {
  LIDS_IMAGE,
  PARTNER_LOGOS,
  claims,
  getCollectionProducts,
  getPlateProducts,
  getSharedProducts,
  productImage,
  productName,
  productTone,
  shortProductCaption,
} from "@/lib/site-content";
import type { Locale } from "@/types/catalogue";
import { PriceListButton } from "@/components/layout/price-list-button";
import { ProductPhoto } from "@/components/media/product-photo";

function collectionLabel(
  locale: Locale,
  key: "emotions" | "rainbow" | "plates",
) {
  const labels = {
    emotions: { uk: "Колекція “Емоції”", en: "Emotions collection" },
    rainbow: { uk: "Колекція “Веселка”", en: "Rainbow collection" },
    plates: { uk: "Паперові тарілки", en: "Paper plates" },
  } as const;
  return labels[key][locale];
}

export function BalancedHome({ locale }: { locale: Locale }) {
  const featured = getSharedProducts();
  const emotions = getCollectionProducts("emotions");
  const rainbow = getCollectionProducts("rainbow");
  const plates = getPlateProducts();
  const plate = plates[0];

  return (
    <>
      <section className="balanced-hero-band proto-enter">
        <div className="balanced-hero balanced-wrap">
          <div className="natural-copy">
            <p className="natural-kicker">{claims.liveHeading[locale]}</p>
            <h1>{claims.heading[locale]}</h1>
            <p className="balanced-lead">{claims.intro[locale]}</p>
            <div className="proto-actions">
              <Link className="proto-btn proto-btn-ochre" href="/shop/">
                {claims.catalogueCta[locale]}
              </Link>
              <Link className="proto-btn proto-btn-ghost" href="/contact/">
                {claims.contactCta[locale]}
              </Link>
              <PriceListButton locale={locale} />
            </div>
          </div>
          <div className="balanced-stack">
            {featured.slice(0, 3).map((product) => (
              <Link
                key={product.id}
                href={productHref(product.slug)}
                className={`balanced-stack-card tone-${productTone(product)}`}
                aria-label={productName(product, locale)}
              >
                <ProductPhoto
                  src={productImage(product)}
                  alt={productName(product, locale)}
                  sizes="30vw"
                  priority
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-moss balanced-collections">
        <div className="balanced-wrap">
          <h2>{collectionLabel(locale, "emotions")}</h2>
          <div className="balanced-color-row">
            {emotions.map((product) => (
              <Link
                key={product.id}
                href={productHref(product.slug)}
                className={`balanced-color-tile tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <ProductPhoto
                    src={productImage(product)}
                    alt={productName(product, locale)}
                    sizes="12rem"
                  />
                </div>
                <span>{shortProductCaption(productName(product, locale))}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-forest balanced-claims">
        <div className="balanced-wrap">
          <p className="natural-kicker natural-kicker-ochre">
            {claims.quality[locale]}
          </p>
          <h2>{claims.maker[locale]}</h2>
          <div className="balanced-claim-grid">
            {[
              claims.range[locale],
              claims.board[locale],
              claims.noGlue[locale],
              claims.print[locale],
              claims.ukraine[locale],
              claims.delivery[locale],
            ].map((text) => (
              <article key={text} className="balanced-claim-card glass-on-dark">
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="balanced-rainbow-band">
        <div className="balanced-wrap">
          <h2>{collectionLabel(locale, "rainbow")}</h2>
          <div className="balanced-rainbow-row">
            {rainbow.map((product) => (
              <Link
                key={product.id}
                href={productHref(product.slug)}
                className={`balanced-rainbow-card tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <ProductPhoto
                    src={productImage(product)}
                    alt={productName(product, locale)}
                    sizes="18rem"
                  />
                </div>
                <strong>
                  {shortProductCaption(productName(product, locale))}
                </strong>
              </Link>
            ))}
          </div>
          <h2>{collectionLabel(locale, "plates")}</h2>
          <div className="balanced-plate-row">
            {plates.map((product) => (
              <Link
                key={product.id}
                href={productHref(product.slug)}
                className={`balanced-rainbow-card tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <ProductPhoto
                    src={productImage(product)}
                    alt={productName(product, locale)}
                    sizes="22rem"
                  />
                </div>
                <strong>
                  {shortProductCaption(productName(product, locale))}
                </strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-kraft balanced-lids-band">
        <div className="balanced-wrap balanced-lids">
          <div className="balanced-panel glass-surface">
            <p className="natural-kicker">{claims.lids[locale]}</p>
            <h2>{claims.print[locale]}</h2>
            <p>{claims.ukraine[locale]}</p>
            <p>{claims.delivery[locale]}</p>
          </div>
          <div className="balanced-lids-stage">
            <div className="proto-photo">
              <ProductPhoto
                src={LIDS_IMAGE}
                alt={claims.lids[locale]}
                sizes="28rem"
              />
            </div>
            {plate ? (
              <Link
                href={productHref(plate.slug)}
                className="balanced-lid-float tone-ochre"
                aria-label={productName(plate, locale)}
              >
                <ProductPhoto
                  src={productImage(plate)}
                  alt={productName(plate, locale)}
                  sizes="9rem"
                />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section id="about" className="balanced-about">
        <div className="balanced-wrap">
          <p className="natural-kicker">{claims.aboutTitle[locale]}</p>
          <h2>{claims.aboutLead[locale]}</h2>
          <div className="balanced-about-copy">
            <p>{claims.aboutOffer[locale]}</p>
            <p>{claims.aboutWarehouse[locale]}</p>
            <h3>{claims.aboutCupsTitle[locale]}</h3>
            <p>{claims.aboutCups[locale]}</p>
            <ul>
              {claims.aboutPoints[locale].map((point) => (
                <li key={point.label}>
                  <strong>{point.label}</strong>
                  {" — "}
                  {point.text}
                </li>
              ))}
            </ul>
            <p>{claims.aboutClose[locale]}</p>
          </div>
        </div>
      </section>

      <section className="section-moss balanced-partners">
        <div className="balanced-wrap">
          <h2>{claims.partners[locale]}</h2>
          <p>{claims.partnersLead[locale]}</p>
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
    </>
  );
}
