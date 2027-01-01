import type { MetadataRoute } from "next";
import { categories, categoryHref, productHref, products } from "@/content";
import { routing } from "@/i18n/routing";
import { localizedPath, absoluteUrl } from "@/lib/seo";
import { isIndexingEnabled } from "@/lib/site";

const staticHrefs = ["/", "/shop/", "/contact/"];
// Prototype routes stay out of the sitemap.

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexingEnabled()) {
    return [];
  }

  const hrefs = [
    ...staticHrefs,
    ...categories.map((category) => categoryHref(category.path)),
    ...products.map((product) => productHref(product.slug)),
  ];

  return hrefs.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: absoluteUrl(localizedPath(href, locale)),
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((available) => [
            available,
            absoluteUrl(localizedPath(href, available)),
          ]),
        ),
      },
    })),
  );
}
