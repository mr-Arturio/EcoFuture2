import { categoryHref, getCategoryByPath } from "@/content/categories";
import { productHref } from "@/content";
import { CATALOGUE_COLLECTIONS } from "@/lib/site-content";

const COLLECTION_IDS = new Set<string>(
  CATALOGUE_COLLECTIONS.map((collection) => collection.id),
);

function withTrailingSlash(pathname: string) {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function catalogueReturnFromLocation(
  pathname: string,
  search: string | URLSearchParams,
) {
  const path = withTrailingSlash(pathname);
  const params =
    typeof search === "string" ? new URLSearchParams(search) : search;

  if (path.startsWith("/product-category/")) {
    return safeCatalogueReturn(path);
  }

  if (path === "/shop/") {
    const collection = params.get("collection");
    return collection && COLLECTION_IDS.has(collection)
      ? `/shop/?collection=${collection}`
      : "/shop/";
  }

  return null;
}

export function safeCatalogueReturn(value: string | null | undefined) {
  if (!value) return null;

  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    return null;
  }

  if (
    !decoded.startsWith("/") ||
    decoded.startsWith("//") ||
    decoded.includes("://") ||
    decoded.includes("\\")
  ) {
    return null;
  }

  let url: URL;
  try {
    url = new URL(decoded, "https://ecofuture.invalid");
  } catch {
    return null;
  }

  if (url.origin !== "https://ecofuture.invalid") return null;

  const path = withTrailingSlash(url.pathname);
  const keys = [...url.searchParams.keys()];

  if (path === "/shop/") {
    if (keys.length === 0) return "/shop/";
    if (keys.length === 1 && keys[0] === "collection") {
      const collection = url.searchParams.get("collection");
      return collection && COLLECTION_IDS.has(collection)
        ? `/shop/?collection=${collection}`
        : null;
    }
    return null;
  }

  if (!path.startsWith("/product-category/") || keys.length > 0) {
    return null;
  }

  const segments = path
    .replace(/^\/product-category\//, "")
    .replace(/\/$/, "")
    .split("/")
    .filter(Boolean);
  const category = getCategoryByPath(segments);
  return category ? categoryHref(category.path) : null;
}

export function productHrefWithReturn(
  slug: string,
  from: string | null | undefined,
) {
  const href = productHref(slug);
  const safe = safeCatalogueReturn(from);
  return safe ? `${href}?from=${encodeURIComponent(safe)}` : href;
}
