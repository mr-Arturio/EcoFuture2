import Image from "next/image";
import { products } from "@/content";
import { Link } from "@/i18n/navigation";
import type { Locale, Product } from "@/types/catalogue";
import { ConceptFooter, ConceptHeader } from "./chrome";
import {
  LIDS_IMAGE,
  PARTNER_LOGOS,
  claims,
  getCollectionProducts,
  getHeroProduct,
  getPlateProducts,
  getProductBySlugSafe,
  getSharedProducts,
  productImage,
  productTone,
  prototypeCatalogue,
  prototypeProduct,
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

function Specs({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <div className="natural-copy">
      <p>{product.summary[locale]}</p>
      {product.volumesMl.length > 0 ? (
        <p>
          {locale === "uk" ? "Об’єм" : "Volume"}: {product.volumesMl.join(", ")} ml
        </p>
      ) : null}
      {product.specsIncomplete ? (
        <p>
          {locale === "uk"
            ? "Характеристики потребують підтвердження."
            : "Specifications need confirmation."}
        </p>
      ) : null}
    </div>
  );
}

function PartnerRow() {
  return (
    <div className="partner-row">
      {PARTNER_LOGOS.map((logo) => (
        // Live partner marks include SVG files that next/image does not serve.
        // eslint-disable-next-line @next/next/no-img-element
        <img key={logo.src} src={logo.src} alt={logo.alt} width={88} height={88} />
      ))}
    </div>
  );
}

function collectionLabel(
  locale: Locale,
  key: "emotions" | "rainbow" | "kraft" | "plates",
) {
  const labels = {
    emotions: { uk: "Колекція “Емоції”", en: "Emotions collection" },
    rainbow: { uk: "Колекція “Веселка”", en: "Rainbow collection" },
    kraft: { uk: "Крафтова лінійка", en: "Kraft range" },
    plates: { uk: "Паперові тарілки", en: "Paper plates" },
  } as const;
  return labels[key][locale];
}

export function ConceptHome({
  concept,
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  if (concept === "natural") return <NaturalHome locale={locale} />;
  if (concept === "balanced") return <BalancedHome locale={locale} />;
  return <ModernHome locale={locale} />;
}

export function ConceptCatalogue({
  concept,
  locale,
}: {
  concept: ConceptId;
  locale: Locale;
}) {
  if (concept === "natural") return <NaturalCatalogue locale={locale} />;
  if (concept === "balanced") return <BalancedCatalogue locale={locale} />;
  return <ModernCatalogue locale={locale} />;
}

export function ConceptProduct({
  concept,
  locale,
  product,
}: {
  concept: ConceptId;
  locale: Locale;
  product: Product;
}) {
  if (concept === "natural") {
    return <NaturalProduct locale={locale} product={product} />;
  }
  if (concept === "balanced") {
    return <BalancedProduct locale={locale} product={product} />;
  }
  return <ModernProduct locale={locale} product={product} />;
}

function NaturalHome({ locale }: { locale: Locale }) {
  const hero = getHeroProduct();
  const pixel = getProductBySlugSafe("паперовий-стакан-піксель");
  const emotions = getCollectionProducts("emotions").slice(0, 5);
  const rainbow = getCollectionProducts("rainbow").slice(0, 3);
  const plates = getPlateProducts();
  const plate = plates[0];

  return (
    <div className="proto-root natural">
      <ConceptHeader concept="natural" locale={locale} />
      <section className="natural-hero natural-wrap proto-enter">
        <div className="natural-copy">
          <p className="natural-kicker">EcoFuture</p>
          <h1>{claims.heading[locale]}</h1>
          <div className="natural-rule" />
          <p className="natural-lead">{claims.liveHeading[locale]}</p>
          <p>{claims.intro[locale]}</p>
          <div className="proto-actions">
            <Link className="proto-btn proto-btn-forest" href={prototypeCatalogue("natural")}>
              {claims.catalogueCta[locale]}
            </Link>
            <a className="proto-btn proto-btn-ghost" href="#contacts">
              {claims.contactCta[locale]}
            </a>
          </div>
        </div>
        <div className="natural-hero-stage">
          <div className="natural-hero-photo proto-photo">
            <Photo
              src={productImage(hero)}
              alt={hero.name[locale]}
              sizes="(min-width: 768px) 40vw, 90vw"
              priority
            />
          </div>
          {pixel ? (
            <Link
              href={prototypeProduct("natural", pixel.slug)}
              className="natural-hero-float tone-forest"
            >
              <Photo src={productImage(pixel)} alt={pixel.name[locale]} sizes="12rem" />
            </Link>
          ) : null}
          {emotions[1] ? (
            <Link
              href={prototypeProduct("natural", emotions[1].slug)}
              className="natural-hero-float natural-hero-float-alt tone-terracotta"
            >
              <Photo
                src={productImage(emotions[1])}
                alt={emotions[1].name[locale]}
                sizes="10rem"
              />
            </Link>
          ) : null}
        </div>
      </section>

      <section className="section-forest natural-claims">
        <div className="natural-wrap natural-claims-grid">
          <div>
            <p className="natural-kicker natural-kicker-ochre">{claims.quality[locale]}</p>
            <h2>{claims.maker[locale]}</h2>
          </div>
          <div className="natural-copy">
            <p>{claims.range[locale]}</p>
            <p>{claims.board[locale]}</p>
            <p>{claims.noGlue[locale]}</p>
          </div>
        </div>
      </section>

      <section className="natural-collections">
        <div className="natural-wrap">
          <p className="natural-kicker">{collectionLabel(locale, "emotions")}</p>
          <div className="natural-swatch-row">
            {emotions.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("natural", product.slug)}
                className={`natural-swatch tone-${productTone(product)}`}
              >
                <div className="natural-swatch-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="10rem" />
                </div>
                <span>{product.name[locale]}</span>
              </Link>
            ))}
          </div>
          <p className="natural-kicker">{collectionLabel(locale, "rainbow")}</p>
          <div className="natural-rainbow-row">
            {rainbow.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("natural", product.slug)}
                className={`natural-rainbow-card tone-${productTone(product)}`}
              >
                <div className="proto-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="18rem" />
                </div>
                <strong>{product.name[locale]}</strong>
              </Link>
            ))}
          </div>
          <p className="natural-kicker">{collectionLabel(locale, "plates")}</p>
          <div className="natural-plate-row">
            {plates.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("natural", product.slug)}
                className={`natural-plate-card tone-${productTone(product)}`}
              >
                <div className="proto-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="22rem" />
                </div>
                <strong>{product.name[locale]}</strong>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-kraft natural-split-band">
        <div className="natural-wrap natural-split">
          <div>
            <p className="natural-kicker">{claims.lids[locale]}</p>
            <h2>{claims.print[locale]}</h2>
            <p>{claims.maker[locale]}</p>
            <p>{claims.ukraine[locale]}</p>
            <p>{claims.delivery[locale]}</p>
          </div>
          <div className="natural-lids-stack">
            <div className="proto-photo">
              <Photo src={LIDS_IMAGE} alt={claims.lids[locale]} sizes="28rem" />
            </div>
            {plate ? (
              <Link
                href={prototypeProduct("natural", plate.slug)}
                className="natural-plate-float tone-ochre"
              >
                <Photo src={productImage(plate)} alt={plate.name[locale]} sizes="10rem" />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="section-moss natural-partners">
        <div className="natural-wrap">
          <h2>{claims.partners[locale]}</h2>
          <p>{claims.partnersLead[locale]}</p>
          <PartnerRow />
        </div>
      </section>
      <ConceptFooter locale={locale} concept="natural" />
    </div>
  );
}

function BalancedHome({ locale }: { locale: Locale }) {
  const featured = getSharedProducts();
  const emotions = getCollectionProducts("emotions");
  const rainbow = getCollectionProducts("rainbow");
  const plates = getPlateProducts();

  return (
    <div className="proto-root balanced">
      <ConceptHeader concept="balanced" locale={locale} />
      <section className="balanced-hero-band proto-enter">
        <div className="balanced-hero balanced-wrap">
          <div className="natural-copy">
            <p className="natural-kicker">{claims.liveHeading[locale]}</p>
            <h1>{claims.heading[locale]}</h1>
            <p>{claims.intro[locale]}</p>
            <p>{claims.maker[locale]}</p>
            <Link className="proto-btn proto-btn-ochre" href={prototypeCatalogue("balanced")}>
              {claims.catalogueCta[locale]}
            </Link>
          </div>
          <div className="balanced-stack">
            {featured.slice(0, 3).map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-stack-card tone-${productTone(product)}`}
                aria-label={product.name[locale]}
              >
                <Photo src={productImage(product)} alt={product.name[locale]} sizes="30vw" />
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
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="12rem" />
                </div>
                <span>{product.name[locale]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-forest balanced-claims">
        <div className="balanced-wrap">
          <p className="natural-kicker natural-kicker-ochre">{claims.quality[locale]}</p>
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
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="18rem" />
                </div>
                <strong>{product.name[locale]}</strong>
              </Link>
            ))}
            {plates.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-rainbow-card tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="18rem" />
                </div>
                <strong>{product.name[locale]}</strong>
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
            <p>{claims.maker[locale]}</p>
          </div>
          <div className="balanced-lids-stage">
            <div className="proto-photo">
              <Photo src={LIDS_IMAGE} alt={claims.lids[locale]} sizes="28rem" />
            </div>
            {rainbow[0] ? (
              <Link
                href={prototypeProduct("balanced", rainbow[0].slug)}
                className="balanced-lid-float tone-ochre"
              >
                <Photo
                  src={productImage(rainbow[0])}
                  alt={rainbow[0].name[locale]}
                  sizes="9rem"
                />
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <section className="balanced-partners">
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

function ModernHome({ locale }: { locale: Locale }) {
  const hero = getHeroProduct();
  const featured = getSharedProducts();
  const emotions = getCollectionProducts("emotions").slice(0, 3);
  const rainbow = getCollectionProducts("rainbow").slice(0, 3);
  const plates = getPlateProducts();

  return (
    <div className="proto-root modern">
      <ConceptHeader concept="modern" locale={locale} />
      <section className="modern-hero-band proto-enter">
        <div className="modern-hero">
          <div className="modern-hero-copy glass-on-dark">
            <p className="natural-kicker natural-kicker-ochre">EcoFuture</p>
            <h1>{claims.heading[locale]}</h1>
            <p>{claims.intro[locale]}</p>
            <Link className="proto-btn proto-btn-ochre" href={prototypeCatalogue("modern")}>
              {claims.catalogueCta[locale]}
            </Link>
          </div>
          <div className="modern-hero-stage">
            <div className="modern-hero-photo">
              <Photo
                src={productImage(hero)}
                alt={hero.name[locale]}
                sizes="(min-width: 768px) 40vw, 90vw"
                priority
              />
            </div>
            {emotions.map((product, index) => (
              <Link
                key={product.id}
                href={prototypeProduct("modern", product.slug)}
                className={`modern-hero-orb tone-${productTone(product)} orb-${index + 1}`}
              >
                <Photo src={productImage(product)} alt={product.name[locale]} sizes="8rem" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="modern-rail modern-wrap">
        {featured.map((product) => (
          <Link
            key={product.id}
            href={prototypeProduct("modern", product.slug)}
            className={`modern-card tone-${productTone(product)}`}
          >
            <div className="modern-card-photo">
              <Photo src={productImage(product)} alt={product.name[locale]} sizes="18rem" />
            </div>
            <div className="modern-card-caption glass-surface">{product.name[locale]}</div>
          </Link>
        ))}
      </div>

      <section className="modern-wrap modern-claim-mosaic">
        {[
          [claims.quality[locale], claims.range[locale], "forest"],
          [claims.print[locale], claims.ukraine[locale], "ochre"],
          [claims.noGlue[locale], claims.board[locale], "terracotta"],
          [claims.delivery[locale], claims.maker[locale], "moss"],
        ].map(([title, text, tone]) => (
          <article key={title} className={`modern-claim-tile tone-${tone}`}>
            <h2>{title}</h2>
            <p>{text}</p>
          </article>
        ))}
      </section>

      <section className="section-forest modern-collection-band">
        <div className="modern-wrap">
          <h2>{collectionLabel(locale, "rainbow")}</h2>
          <div className="modern-collection-row">
            {[...rainbow, ...plates].map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("modern", product.slug)}
                className={`modern-collection-card tone-${productTone(product)}`}
              >
                <div className="modern-card-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="16rem" />
                </div>
                <div className="modern-card-caption glass-surface">{product.name[locale]}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="modern-wrap modern-lids">
        <div className="modern-product-stage tone-kraft">
          <div className="modern-product-photo">
            <Photo src={LIDS_IMAGE} alt={claims.lids[locale]} sizes="80vw" />
          </div>
          <div className="modern-product-panel glass-surface">
            <h2>{claims.lids[locale]}</h2>
            <p>{claims.maker[locale]}</p>
          </div>
        </div>
      </section>

      <section className="section-kraft modern-partners">
        <div className="modern-wrap">
          <h2>{claims.partners[locale]}</h2>
          <p>{claims.partnersLead[locale]}</p>
          <PartnerRow />
        </div>
      </section>
      <ConceptFooter locale={locale} concept="modern" />
    </div>
  );
}

function NaturalCatalogue({ locale }: { locale: Locale }) {
  const [lead, second, ...rest] = products;

  return (
    <div className="proto-root natural">
      <ConceptHeader concept="natural" locale={locale} />
      <section className="natural-catalogue natural-wrap">
        <p className="natural-kicker">EcoFuture</p>
        <h1>{claims.catalogueCta[locale]}</h1>
        {lead ? (
          <Link href={prototypeProduct("natural", lead.slug)} className="natural-catalogue-lead">
            <div className={`natural-feature-photo tone-${productTone(lead)}`}>
              <Photo src={productImage(lead)} alt={lead.name[locale]} sizes="40vw" priority />
            </div>
            <div className="natural-copy">
              <h2>{lead.name[locale]}</h2>
              <p>{lead.summary[locale]}</p>
            </div>
          </Link>
        ) : null}
        {second ? (
          <Link
            href={prototypeProduct("natural", second.slug)}
            className="natural-catalogue-second"
          >
            <div className="natural-copy">
              <h2>{second.name[locale]}</h2>
              <p>{second.summary[locale]}</p>
            </div>
            <div className={`natural-feature-photo tone-${productTone(second)}`}>
              <Photo src={productImage(second)} alt={second.name[locale]} sizes="36vw" />
            </div>
          </Link>
        ) : null}
        <div className="natural-mosaic">
          {rest.map((product, index) => (
            <Link
              key={product.id}
              href={prototypeProduct("natural", product.slug)}
              className={`natural-item ${index % 5 === 0 ? "natural-item-wide" : ""}`}
            >
              <div className={`proto-photo tone-${productTone(product)}`}>
                <Photo src={productImage(product)} alt={product.name[locale]} sizes="30vw" />
              </div>
              <h3>{product.name[locale]}</h3>
            </Link>
          ))}
        </div>
      </section>
      <ConceptFooter locale={locale} concept="natural" />
    </div>
  );
}

function BalancedCatalogue({ locale }: { locale: Locale }) {
  const featured = getSharedProducts();
  const featuredIds = new Set(featured.map((product) => product.id));
  const rest = products.filter((product) => !featuredIds.has(product.id));

  return (
    <div className="proto-root balanced">
      <ConceptHeader concept="balanced" locale={locale} />
      <section className="balanced-catalogue">
        <div className="balanced-wrap">
          <p className="natural-kicker">{claims.liveHeading[locale]}</p>
          <h1>{claims.catalogueCta[locale]}</h1>
          <div className="balanced-chips">
            {featured.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-chip glass-surface tone-${productTone(product)}`}
              >
                {product.name[locale]}
              </Link>
            ))}
          </div>
          <div className="balanced-mosaic">
            {featured.map((product, index) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-mosaic-feature tone-${productTone(product)} ${index === 0 ? "is-lead" : ""}`}
              >
                <div className="balanced-card-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="30vw" />
                </div>
                <strong>{product.name[locale]}</strong>
              </Link>
            ))}
          </div>
          <div className="balanced-grid">
            {rest.map((product) => (
              <Link
                key={product.id}
                href={prototypeProduct("balanced", product.slug)}
                className={`balanced-card tone-${productTone(product)}`}
              >
                <div className="balanced-card-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="30vw" />
                </div>
                <strong>{product.name[locale]}</strong>
                <span>{product.summary[locale]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ConceptFooter locale={locale} concept="balanced" />
    </div>
  );
}

function ModernCatalogue({ locale }: { locale: Locale }) {
  return (
    <div className="proto-root modern">
      <ConceptHeader concept="modern" locale={locale} />
      <section className="modern-catalogue">
        <div className="modern-wrap">
          <p className="natural-kicker natural-kicker-ochre">{claims.liveHeading[locale]}</p>
          <h1>{claims.catalogueCta[locale]}</h1>
          <div className="modern-mosaic">
            {products.map((product, index) => (
              <Link
                key={product.id}
                href={prototypeProduct("modern", product.slug)}
                className={`modern-card tone-${productTone(product)} ${index % 6 === 0 ? "is-tall" : ""}`}
              >
                <div className="modern-card-photo">
                  <Photo src={productImage(product)} alt={product.name[locale]} sizes="30vw" />
                </div>
                <div className="modern-card-caption glass-surface">
                  <strong>{product.name[locale]}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ConceptFooter locale={locale} concept="modern" />
    </div>
  );
}

function NaturalProduct({
  locale,
  product,
}: {
  locale: Locale;
  product: Product;
}) {
  return (
    <div className="proto-root natural">
      <ConceptHeader concept="natural" locale={locale} />
      <article className={`natural-product natural-wrap tone-${productTone(product)}`}>
        <div className={`natural-feature-photo tone-${productTone(product)}`}>
          <Photo
            src={productImage(product)}
            alt={product.name[locale]}
            sizes="50vw"
            priority
          />
        </div>
        <div className="natural-copy natural-product-copy">
          <Link href={prototypeCatalogue("natural")}>{claims.catalogueCta[locale]}</Link>
          <h1>{product.name[locale]}</h1>
          <Specs product={product} locale={locale} />
        </div>
      </article>
      <ConceptFooter locale={locale} concept="natural" />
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
    <div className={`proto-root balanced product-wash tone-${productTone(product)}`}>
      <ConceptHeader concept="balanced" locale={locale} />
      <article className="balanced-product balanced-wrap">
        <div className={`balanced-card-photo balanced-product-photo tone-${productTone(product)}`}>
          <Photo
            src={productImage(product)}
            alt={product.name[locale]}
            sizes="50vw"
            priority
          />
        </div>
        <div className="balanced-panel glass-surface">
          <Link href={prototypeCatalogue("balanced")}>{claims.catalogueCta[locale]}</Link>
          <h1>{product.name[locale]}</h1>
          <Specs product={product} locale={locale} />
        </div>
      </article>
      <ConceptFooter locale={locale} concept="balanced" />
    </div>
  );
}

function ModernProduct({
  locale,
  product,
}: {
  locale: Locale;
  product: Product;
}) {
  return (
    <div className="proto-root modern">
      <ConceptHeader concept="modern" locale={locale} />
      <article className="modern-product modern-wrap">
        <div className={`modern-product-stage tone-${productTone(product)}`}>
          <div className="modern-product-photo">
            <Photo
              src={productImage(product)}
              alt={product.name[locale]}
              sizes="80vw"
              priority
            />
          </div>
          <div className="modern-product-panel glass-surface">
            <Link href={prototypeCatalogue("modern")}>{claims.catalogueCta[locale]}</Link>
            <h1>{product.name[locale]}</h1>
            <Specs product={product} locale={locale} />
          </div>
        </div>
      </article>
      <ConceptFooter locale={locale} concept="modern" />
    </div>
  );
}
