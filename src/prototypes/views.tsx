import Image from "next/image";
import { products } from "@/content";
import { company } from "@/content/company";
import { Link } from "@/i18n/navigation";
import type { Locale, Product } from "@/types/catalogue";
import { CatalogueBrowser } from "./catalogue-browser";
import { CatalogueProductLink } from "./catalogue-product-link";
import { ConceptFooter, ConceptHeader } from "./chrome";
import { ProductBackLink } from "./product-back-link";
import {
  LIDS_IMAGE,
  PARTNER_LOGOS,
  claims,
  getCatalogueCategoryFilters,
  getCatalogueCollectionFilters,
  getCollectionProducts,
  getPlateProducts,
  getSharedProducts,
  productImage,
  productTone,
  prototypeCatalogue,
  prototypeProduct,
  shortProductCaption,
  type ConceptId,
} from "./model";

function Photo({
  src,
  alt,
  sizes,
  priority = false,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className="object-contain p-4"
    />
  );
}

function PartnerRow() {
  return (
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
  );
}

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

function constructionLabel(
  locale: Locale,
  value: Product["construction"][number],
) {
  const labels = {
    "single-wall": { uk: "Одношаровий", en: "Single-wall" },
    "double-wall": { uk: "Двошаровий", en: "Double-wall" },
    corrugated: { uk: "Гофрований", en: "Corrugated" },
  } as const;
  return labels[value][locale];
}

function usableSummary(product: Product, locale: Locale) {
  const text = product.summary[locale].trim();
  if (!text) return null;
  if (/[:：–-]\s*$/.test(text)) return null;
  if (/incomplete|need confirmation|потребують підтвердження/i.test(text))
    return null;
  return text;
}

function Specs({ product, locale }: { product: Product; locale: Locale }) {
  const summary = usableSummary(product, locale);

  return (
    <div className="balanced-specs">
      {summary ? <p>{summary}</p> : null}
      {product.volumesMl.length > 0 ? (
        <p>
          <span>{locale === "uk" ? "Об’єм" : "Volume"}</span>
          {product.volumesMl.join(", ")} ml
        </p>
      ) : null}
      {product.construction.length > 0 ? (
        <p>
          <span>{locale === "uk" ? "Конструкція" : "Construction"}</span>
          {product.construction
            .map((item) => constructionLabel(locale, item))
            .join(", ")}
        </p>
      ) : null}
      {product.specsIncomplete ? (
        <p className="balanced-specs-note">
          {locale === "uk"
            ? "Характеристики потребують підтвердження."
            : "Specifications need confirmation."}
        </p>
      ) : null}
    </div>
  );
}

export function ConceptHome({
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  return <BalancedHome locale={locale} />;
}

export function ConceptCatalogue({
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  return <BalancedCatalogue locale={locale} />;
}

export function ConceptProduct({
  locale,
  product,
}: {
  concept: ConceptId;
  locale: Locale;
  product: Product;
}) {
  return <BalancedProduct locale={locale} product={product} />;
}

function BalancedHome({ locale }: { locale: Locale }) {
  const featured = getSharedProducts();
  const emotions = getCollectionProducts("emotions");
  const rainbow = getCollectionProducts("rainbow");
  const plates = getPlateProducts();
  const plate = plates[0];

  return (
    <div className="proto-root balanced">
      <ConceptHeader concept="balanced" locale={locale} />
      <section className="balanced-hero-band proto-enter">
        <div className="balanced-hero balanced-wrap">
          <div className="natural-copy">
            <p className="natural-kicker">{claims.liveHeading[locale]}</p>
            <h1>{claims.heading[locale]}</h1>
            <p className="balanced-lead">{claims.intro[locale]}</p>
            <div className="proto-actions">
              <Link
                className="proto-btn proto-btn-ochre"
                href={prototypeCatalogue("balanced")}
              >
                {claims.catalogueCta[locale]}
              </Link>
              <a className="proto-btn proto-btn-ghost" href="#contacts">
                {claims.contactCta[locale]}
              </a>
            </div>
          </div>
          <div className="balanced-stack">
            {featured.slice(0, 3).map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-stack-card tone-${productTone(product)}`}
                aria-label={product.name[locale]}
              >
                <Photo src={productImage(product)} alt="" sizes="30vw" />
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
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-color-tile tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <Photo src={productImage(product)} alt="" sizes="12rem" />
                </div>
                <span>{shortProductCaption(product.name[locale])}</span>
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
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-rainbow-card tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <Photo src={productImage(product)} alt="" sizes="18rem" />
                </div>
                <strong>{shortProductCaption(product.name[locale])}</strong>
              </Link>
            ))}
          </div>
          <h2>{collectionLabel(locale, "plates")}</h2>
          <div className="balanced-plate-row">
            {plates.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-rainbow-card tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <Photo src={productImage(product)} alt="" sizes="22rem" />
                </div>
                <strong>{shortProductCaption(product.name[locale])}</strong>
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
              <Photo src={LIDS_IMAGE} alt={claims.lids[locale]} sizes="28rem" />
            </div>
            {plate ? (
              <Link
                href={prototypeProduct("balanced", plate.slug)}
                className="balanced-lid-float tone-ochre"
                aria-label={plate.name[locale]}
              >
                <Photo src={productImage(plate)} alt="" sizes="9rem" />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-moss balanced-partners">
        <div className="balanced-wrap">
          <h2>{claims.partners[locale]}</h2>
          <p>{claims.partnersLead[locale]}</p>
          <PartnerRow />
        </div>
      </section>
      <ConceptFooter locale={locale} concept="balanced" />
    </div>
  );
}

function BalancedCatalogue({ locale }: { locale: Locale }) {
  const featured = getSharedProducts();
  const categoryFilters = getCatalogueCategoryFilters(locale);
  const collectionFilters = getCatalogueCollectionFilters(locale);
  const validIds = [
    "all",
    ...categoryFilters.map((item) => item.id),
    ...collectionFilters.map((item) => item.id),
  ];

  return (
    <div className="proto-root balanced">
      <ConceptHeader concept="balanced" locale={locale} />
      <section className="balanced-catalogue">
        <div className="balanced-wrap">
          <p className="natural-kicker">{claims.liveHeading[locale]}</p>
          <h1>{claims.catalogueCta[locale]}</h1>
          <CatalogueBrowser
            locale={locale}
            products={products}
            categoryFilters={categoryFilters}
            collectionFilters={collectionFilters}
            featured={
              <div className="balanced-mosaic">
                {featured.map((product, index) => (
                  <CatalogueProductLink
                    key={product.id}
                    href={prototypeProduct("balanced", product.slug)}
                    className={`balanced-mosaic-feature tone-${productTone(product)} ${index === 0 ? "is-lead" : ""}`}
                    validIds={validIds}
                  >
                    <div className="balanced-card-photo">
                      <Photo
                        src={productImage(product)}
                        alt=""
                        sizes="30vw"
                        priority={index === 0}
                      />
                    </div>
                    <strong>{product.name[locale]}</strong>
                  </CatalogueProductLink>
                ))}
              </div>
            }
          />
        </div>
      </section>
      <ConceptFooter locale={locale} concept="balanced" />
    </div>
  );
}

function BalancedProduct({
  locale,
  product,
}: {
  locale: Locale;
  product: Product;
}) {
  return (
    <div
      className={`proto-root balanced product-wash tone-${productTone(product)}`}
    >
      <ConceptHeader concept="balanced" locale={locale} />
      <article className="balanced-product balanced-wrap">
        <div
          className={`balanced-card-photo balanced-product-photo tone-${productTone(product)}`}
        >
          <Photo
            src={productImage(product)}
            alt={product.name[locale]}
            sizes="(min-width: 768px) 46vw, 92vw"
            priority
          />
        </div>
        <div className="balanced-panel glass-surface">
          <ProductBackLink locale={locale} />
          <h1>{product.name[locale]}</h1>
          <Specs product={product} locale={locale} />
          <div className="balanced-product-actions">
            <a className="proto-btn proto-btn-forest" href="#contacts">
              {claims.wholesaleCta[locale]}
            </a>
            <a className="balanced-product-phone" href={company.phoneHref}>
              {company.phoneDisplay}
            </a>
            <a
              className="balanced-product-phone"
              href={`mailto:${company.email}`}
            >
              {company.email}
            </a>
          </div>
        </div>
      </article>
      <ConceptFooter locale={locale} concept="balanced" />
    </div>
  );
}
