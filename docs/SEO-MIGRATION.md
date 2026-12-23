# SEO migration

Status: preliminary URL discovery from the live site, public WordPress/WooCommerce APIs, and HTTP checks. Search Console, analytics landing-page reports, and a full crawl export were not available. Recheck this map before launch.

Canonical production host assumption: `https://www.ecofuture.com.ua`  
Non-www currently 301s to www. Keep that host rule at the DNS/CDN layer.

## URL policy for the new site

- Ukrainian is the default locale and stays unprefixed: `/`, `/shop/`, `/product/{slug}/`
- English uses `/en/` and mirrors the same paths
- `localeDetection` is off, so `/` never auto-redirects to `/en/`
- Trailing slashes stay enabled to match indexed WooCommerce URLs
- Catalogue navigation label is “Product Catalogue” / “Каталог продукції”; the URL remains `/shop/`
- 301/308 only when a real replacement page exists
- If no replacement exists, return 404 or 410
- Local, preview, and unfinished deployments stay `noindex`
- The production sitemap should list only canonical completed pages

## Locale and metadata

Implemented in Phase 1:

- `html lang` follows the active locale
- Canonical and `hreflang` come from page metadata, not next-intl `Link` headers (`alternateLinks: false`)
- `x-default` points at the Ukrainian URL
- `robots.txt` disallows all crawling while `SITE_INDEXING` is not `true`
- `sitemap.ts` returns an empty list until indexing is enabled

XML sitemaps on the live site currently 404:

- `/sitemap.xml`
- `/wp-sitemap.xml`
- `/sitemap_index.xml`

## Preserve

| Current URL                                        | New URL  | Notes                        |
| -------------------------------------------------- | -------- | ---------------------------- |
| `/`                                                | `/`      | Ukrainian homepage           |
| `/shop/`                                           | `/shop/` | Catalogue index              |
| `/product-category/paper_cups/`                    | same     | Cups                         |
| `/product-category/paper_cups/1layer/`             | same     | Single-wall                  |
| `/product-category/paper_cups/2layers/`            | same     | Double-wall                  |
| `/product-category/paper_cups/gafro/`              | same     | Corrugated                   |
| `/product-category/paper_cups/великодня-колекція/` | same     | Easter                       |
| `/product-category/paper_cups/емоції/`             | same     | Emotions                     |
| `/product-category/paper_plates/`                  | same     | Plates                       |
| `/product-category/sets/`                          | same     | Picnic sets                  |
| `/product/{slug}/`                                 | same     | All 23 current product slugs |

English equivalents are the same paths under `/en/`. Those English URLs are new and should be added to the sitemap only after the English pages are complete.

### Product URLs to preserve

- `/product/паперовий-стакан-рік-коня-сірий/`
- `/product/паперовий-стакан-рік-коня-чорний/`
- `/product/паперовий-стакан-великдень2/`
- `/product/паперовий-стакан-великдень/`
- `/product/паперова-тарілка-крафт/`
- `/product/паперова-тарілка-біла/`
- `/product/шоколад/`
- `/product/набір-для-пікніку-крафт/`
- `/product/набір-для-пікніку-білий/`
- `/product/паперовий-стакан-емоції-фіолетовий/`
- `/product/паперовий-стакан-емоції-помаранчеви-2/`
- `/product/паперовий-стакан-емоції-помаранчеви/`
- `/product/паперовий-стакан-емоції-синій/`
- `/product/паперовий-стакан-емоції-коричневий/`
- `/product/паперовий-стакан-веселка-жовтий/`
- `/product/паперовий-стакан-веселка-бірюзовий/`
- `/product/паперовий-стакан-coffee/`
- `/product/паперовий-стакан-піксель/`
- `/product/крафтовий-стакан-сова/`
- `/product/крафтовий-стакан/`
- `/product/крафтовий-стакан-олені/`
- `/product/паперовий-стакан-веселка/`
- `/product/фієста/`

Keep the existing misspelled Emotions slugs unless Search Console shows a stronger replacement plus a planned 301.

## Redirects

| Current URL       | Action | Target         | Reason                                                          |
| ----------------- | ------ | -------------- | --------------------------------------------------------------- |
| `/contact-us/`    | 308    | `/contact/`    | Dummy leftover; real contacts will live on the new contact page |
| `/store/`         | 308    | `/shop/`       | Theme leftover; catalogue is the replacement                    |
| `/en/contact-us/` | 308    | `/en/contact/` | Same mapping under English                                      |
| `/en/store/`      | 308    | `/en/shop/`    | Same mapping under English                                      |

`/about-us/` stays 404 until a real about page exists. Do not redirect it to the homepage.

## Gone

Return 410 for leftover URLs with no replacement:

- `/cart/`
- `/checkout/`
- `/my-account/`
- `/sample-page/`
- `/hello-world/`
- `/14-2/`
- `/13-2/`
- `/wpms-html-sitemap/`

The same unprefixed paths under `/en/` also return 410.

## Media and download URLs

These WordPress upload URLs are still live and may be hotlinked or indexed:

- Price list: `https://www.ecofuture.com.ua/wp-content/uploads/2026/01/Прайс-2026.docx`
- Older lists under `/wp-content/uploads/2025/04/`
- Logo: `https://www.ecofuture.com.ua/wp-content/uploads/2025/04/newLogo.webp`
- Product images under `/wp-content/uploads/2025/` and `/wp-content/uploads/2026/`

Do not delete or rewrite those upload URLs until local files and a redirect/preservation plan exist. Phase 1 still loads catalogue images from the WordPress host.

If the price list later moves to `/downloads/`, add a 301 from the confirmed public file URL. Do not publish the DOCX from this repo until the file is approved.

## Launch checklist still open

- Search Console URL export
- Confirm www canonical and HTTPS
- Confirm whether `/shop/` remains the long-term catalogue URL
- Decide 301 targets after about, manufacturing, and legal pages exist
- Replace remote WordPress image URLs
- Enable `SITE_INDEXING=true` only on the production launch
- Submit a sitemap that contains only completed canonical pages
