export { company } from "./company";
export { categories, categoryHref, getCategoryByPath } from "./categories";
export { products } from "./products";

import { products } from "./products";
import type { Product, ProductCategoryId } from "@/types/catalogue";

export function getProductBySlug(slug: string) {
  const decoded = decodeURIComponent(slug);
  return products.find((product) => product.slug === decoded);
}

export function getProductsByCategoryPath(segments: string[]): Product[] {
  const path = segments.map((segment) => decodeURIComponent(segment));
  const leaf = path[path.length - 1];

  if (!leaf) {
    return [];
  }

  if (path[0] === "paper_cups" && path.length === 1) {
    return products.filter((product) => product.categoryIds.includes("cups"));
  }

  if (
    ["1layer", "2layers", "gafro", "великодня-колекція", "емоції"].includes(
      leaf,
    )
  ) {
    return products.filter((product) =>
      product.sourceCategories.includes(leaf),
    );
  }

  const categoryMap: Record<string, ProductCategoryId> = {
    paper_plates: "plates",
    sets: "sets",
  };

  const categoryId = categoryMap[path[0] ?? ""];
  if (categoryId) {
    return products.filter((product) =>
      product.categoryIds.includes(categoryId),
    );
  }

  return [];
}

export function productHref(slug: string) {
  return `/product/${slug}/`;
}
