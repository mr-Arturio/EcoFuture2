# Content inventory

Audit date: 2026-12-22  
Source: live WordPress/WooCommerce site at `https://www.ecofuture.com.ua/`  
Status: preliminary. Search Console and a full crawl export were not available.

This inventory copies only verified public facts. It does not invent missing specifications, certifications, partner names, or environmental claims.

## Business facts currently published

| Field                      | Live value                                                                           | Treatment                                      |
| -------------------------- | ------------------------------------------------------------------------------------ | ---------------------------------------------- |
| Public brand               | EcoFuture                                                                            | Use on the new site                            |
| Phone                      | `+38 (068) 974 30 40`                                                                | Publish                                        |
| Email                      | `ecofutureukr@gmail.com`                                                             | Publish                                        |
| Address                    | `вул. Київська 12, Вишневе, Київська обл., 08132`                                    | Publish                                        |
| Hours                      | Mon–Fri 8:00–18:00, Sat 9:00–12:00                                                   | Publish                                        |
| Homepage title             | `Виробник паперових стаканів`                                                        | Preserve as the Ukrainian homepage title       |
| Homepage description       | `Виробництво та продаж паперових стаканів, стаканчиків, тарілок. Набори для пікніку` | Preserve as the Ukrainian homepage description |
| Legal name on price list   | `ТОВ «УНАВА ФАСТ»`                                                                   | Confirmed for publication                      |
| Second phone on price list | `0681270146`                                                                         | Confirmed for publication                      |

Homepage manufacturing claims reconfirmed as current. Reuse only the live wording and assets:

- Single-wall and double-wall cups, 110–500 ml
- Corrugated cups
- Board 190–350 g/m²
- PE coating 15–22
- No traditional glue
- Lids and related products
- Custom logo or artwork
- Made in Ukraine
- Delivery in Ukraine

Do not invent missing certificate names, partner names, MOQ numbers, or lid SKUs.

## Current information architecture

WordPress + Astra + Elementor + WooCommerce, used as a catalogue. Canonical host is `www`. Product and category URLs use trailing slashes. There is no English version, no hreflang, and no privacy policy.

### Pages

| URL                         | Live content                | Phase 1 decision                                              |
| --------------------------- | --------------------------- | ------------------------------------------------------------- |
| `/`                         | Real homepage               | Rebuild later; Phase 1 shell only                             |
| `/shop/`                    | WooCommerce catalogue       | Keep URL; nav label “Product Catalogue” / “Каталог продукції” |
| `/product/{slug}/`          | 23 product pages            | Keep URLs                                                     |
| `/product-category/{slug}/` | Category archives           | Keep URLs                                                     |
| `/about-us/`                | Plant lorem ipsum           | 404 until a real about page exists                            |
| `/contact-us/`              | Dummy New York contact data | 308 to `/contact/`                                            |
| `/store/`                   | “Featured Plants” leftover  | 308 to `/shop/`                                               |
| `/cart/`                    | Woo leftover                | 410                                                           |
| `/checkout/`                | Woo leftover                | 410                                                           |
| `/my-account/`              | Woo leftover                | 410                                                           |
| `/sample-page/`             | WordPress leftover          | 410                                                           |
| `/hello-world/`             | Default post leftover       | 410                                                           |
| `/14-2/`                    | Empty leftover              | 410                                                           |
| `/13-2/`                    | Empty leftover              | 410                                                           |
| `/wpms-html-sitemap/`       | Empty HTML sitemap          | 410                                                           |
| `/404-error-page/`          | Theme 404 helper page       | Not part of the public IA                                     |

Real contact and about content currently lives on the homepage, not on the leftover inner pages.

## Catalogue

23 WooCommerce products. Every published price is `0`. The new site must not show Woo placeholder prices.

Counts from live category membership:

- Cups: 19 in `/product-category/paper_cups/`
- Single-wall `1layer`: 6
- Double-wall `2layers`: 9
- Corrugated `gafro`: 8
- Easter collection: 2
- Emotions collection: 5
- Plates: 2
- Picnic sets: 2

Pixel cup is tagged both `1layer` and `2layers`. Its short description says double-wall corrugated. That conflict is unresolved.

### Categories to preserve

| URL                                                | Ukrainian name used on the new shell |
| -------------------------------------------------- | ------------------------------------ |
| `/product-category/paper_cups/`                    | Стакани                              |
| `/product-category/paper_cups/1layer/`             | Одношарові                           |
| `/product-category/paper_cups/2layers/`            | Двошарові                            |
| `/product-category/paper_cups/gafro/`              | Гофро                                |
| `/product-category/paper_cups/великодня-колекція/` | Великодня колекція                   |
| `/product-category/paper_cups/емоції/`             | Емоції                               |
| `/product-category/paper_plates/`                  | Тарілки                              |
| `/product-category/sets/`                          | Набори                               |

There is no lids or accessories category.

### Products

| ID   | URL slug                                | Ukrainian name                         | Live categories                    | Notes                              |
| ---- | --------------------------------------- | -------------------------------------- | ---------------------------------- | ---------------------------------- |
| 2328 | `паперовий-стакан-рік-коня-сірий`       | Паперовий Стакан “Рік Коня” сірий      | 1layer, paper_cups                 | Volumes listed                     |
| 2326 | `паперовий-стакан-рік-коня-чорний`      | Паперовий Стакан “Рік Коня” чорний     | 1layer, paper_cups                 | Volumes listed                     |
| 2208 | `паперовий-стакан-великдень2`           | Паперовий Стакан “Великдень2”          | easter, gafro, 2layers, paper_cups | Volumes listed                     |
| 2205 | `паперовий-стакан-великдень`            | Паперовий Стакан “Великдень”           | easter, gafro, 2layers, paper_cups | Volumes listed                     |
| 2192 | `паперова-тарілка-крафт`                | Паперова Тарілка “Крафт”               | paper_plates                       | Size field blank                   |
| 2189 | `паперова-тарілка-біла`                 | Паперова Тарілка біла                  | paper_plates                       | Size field blank                   |
| 2177 | `шоколад`                               | Паперовий Стакан “Шоколад”             | gafro, 2layers, paper_cups         | Volumes listed                     |
| 2172 | `набір-для-пікніку-крафт`               | Набір для пікніку Крафт                | sets                               | Contents blank                     |
| 2168 | `набір-для-пікніку-білий`               | Набір для пікніку Білий                | sets                               | Contents listed                    |
| 2167 | `паперовий-стакан-емоції-фіолетовий`    | Паперовий стакан “Емоції” фіолетовий   | emotions, paper_cups               | Sizes blank; construction untagged |
| 2165 | `паперовий-стакан-емоції-помаранчеви-2` | Паперовий стакан “Емоції” помаранчевий | emotions, paper_cups               | Slug typo preserved; sizes blank   |
| 2161 | `паперовий-стакан-емоції-помаранчеви`   | Паперовий стакан “Емоції” зелений      | emotions, paper_cups               | Slug says orange, name says green  |
| 2160 | `паперовий-стакан-емоції-синій`         | Паперовий стакан “Емоції” синій        | emotions, paper_cups               | Sizes blank                        |
| 2151 | `паперовий-стакан-емоції-коричневий`    | Паперовий стакан “Емоції” коричневий   | emotions, paper_cups               | Sizes blank                        |
| 2139 | `паперовий-стакан-веселка-жовтий`       | Паперовий стакан “Веселка” Жовтий      | gafro, 2layers, paper_cups         | Sizes blank                        |
| 2138 | `паперовий-стакан-веселка-бірюзовий`    | Паперовий стакан “Веселка” Бірюзо́вий   | gafro, 2layers, paper_cups         | Sizes blank                        |
| 2133 | `паперовий-стакан-coffee`               | Паперовий Стакан “Coffee”              | gafro, 2layers, paper_cups         | Volumes listed                     |
| 2128 | `паперовий-стакан-піксель`              | Паперовий Стакан “Піксель”             | 2layers, 1layer, paper_cups        | Conflicting construction tags      |
| 2114 | `крафтовий-стакан-сова`                 | Крафтовий Стакан “Сова”                | 1layer, paper_cups                 | 175 ml, 250 ml                     |
| 2102 | `крафтовий-стакан`                      | Крафтовий Стакан                       | 1layer, paper_cups                 | 110–500 ml                         |
| 2088 | `крафтовий-стакан-олені`                | Крафтовий Стакан “Олені”               | 1layer, paper_cups                 | 175 ml, 250 ml                     |
| 2071 | `паперовий-стакан-веселка`              | Паперовий стакан “Веселка” Червоний    | gafro, 2layers, paper_cups         | Sizes blank                        |
| 2066 | `фієста`                                | Паперовий Стакан “Фієста”              | gafro, 2layers, paper_cups         | Volumes listed                     |

Product pages have almost no real descriptions. Several short descriptions are placeholders such as `Короткий опис продукції` or empty `Розміри:` fields.

Typed catalogue data now lives in `src/content/products.ts`. English names and summaries are working translations of the live Ukrainian short descriptions, not new product claims.

## Downloads

| File                  | URL                                                                                                                  | Notes                                                                                                                            |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Current price list    | `https://www.ecofuture.com.ua/wp-content/uploads/2026/01/Прайс-2026.docx`                                            | Dated 01.01.2026. Header includes legal name and second phone. Not copied into `public/downloads/` until confirmed for shipping. |
| Older price list      | `https://www.ecofuture.com.ua/wp-content/uploads/2025/04/Прайс-лист-ECOFUTURE-основний-станом-на-01.04.2024р.docx`   | Superseded candidate                                                                                                             |
| Older price list copy | `https://www.ecofuture.com.ua/wp-content/uploads/2025/04/Прайс-лист-ECOFUTURE-основний-станом-на-01.04.2024р-1.docx` | Duplicate candidate                                                                                                              |

Preferred future public format: PDF, after the current list is confirmed.

## Media

WordPress media library sample: 156 items.

- 152 images, all with empty alt text
- 98 JPEG, 35 WebP, 16 PNG, 3 SVG
- 3 DOCX files, 1 ZIP
- 150 items dated 2025, 6 dated 2026
- January 2026 Photoroom cutouts are the current product photography set

Selected assets:

- Logo used in Phase 1: `https://www.ecofuture.com.ua/wp-content/uploads/2025/04/newLogo.webp`, copied to `public/brand/logo.webp`
- Other logo variants: `logo1.svg`, `newLogo-1.png`, `Square_logoGPT-1.png`, `logo_prtsc.png`
- Lids image exists: `https://www.ecofuture.com.ua/wp-content/uploads/2025/04/lids.webp`

Phase 1 product shells still load images from the live WordPress host. Local copies, alt text, and a media migration plan belong to a later phase. No AI-generated product images.

## Confirmed Phase 2 content decisions

- Publish `ТОВ «УНАВА ФАСТ»` and `0681270146`
- Lids, printing, certifications, partner logos, and homepage manufacturing claims are current
- Use only live-site wording and assets
- Ignore blank-spec missing versus unpublished for now; leave incomplete labels
- Price-list format is deferred; do not ship a PDF in Phase 2
- Contact-form destination inbox is `ecofutureukr@gmail.com`; choose the provider later; do not wire the form in Phase 2
- `/shop/` is not the long-term catalogue URL; keep it during Phase 2; choose the replacement URL and `/shop/` 301 before catalogue implementation

Partner logo files copied from the live homepage into `public/partners/` for prototype use:

- `аврора_лого.png`
- `папірус_лого.svg`
- `Epicentrk.svg`
- `ЕКО_МАРКЕТ.svg.png`

## Missing or unconfirmed content

Confirm before later phases:

- Certificate names, if they should be published
- Printing MOQ numbers, if they should be published
- Lid SKUs, if a lids catalogue should exist
- Privacy policy and any other legal pages

## What Phase 1 stored in the repo

- `src/content/company.ts` — verified public contacts, including legal name and second phone
- `public/partners/` — live homepage partner logos copied for prototypes
- `src/content/categories.ts` — preserved category paths
- `src/content/products.ts` — 23 products with stable IDs, decoded slugs, localized names/summaries, source categories, and image URLs
- `public/brand/logo.webp` — current logo file
