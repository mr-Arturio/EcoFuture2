import type { CatalogueCategory } from "@/types/catalogue";

export const categories: CatalogueCategory[] = [
  {
    id: "cups",
    path: ["paper_cups"],
    name: { uk: "Стакани", en: "Paper cups" },
  },
  {
    id: "cups-single-wall",
    path: ["paper_cups", "1layer"],
    name: { uk: "Одношарові", en: "Single-wall cups" },
    parentId: "cups",
  },
  {
    id: "cups-double-wall",
    path: ["paper_cups", "2layers"],
    name: { uk: "Двошарові", en: "Double-wall cups" },
    parentId: "cups",
  },
  {
    id: "cups-corrugated",
    path: ["paper_cups", "gafro"],
    name: { uk: "Гофро", en: "Corrugated cups" },
    parentId: "cups",
  },
  {
    id: "collection-easter",
    path: ["paper_cups", "великодня-колекція"],
    name: { uk: "Великодня колекція", en: "Easter collection" },
    parentId: "cups",
  },
  {
    id: "collection-emotions",
    path: ["paper_cups", "емоції"],
    name: { uk: "Емоції", en: "Emotions" },
    parentId: "cups",
  },
  {
    id: "plates",
    path: ["paper_plates"],
    name: { uk: "Тарілки", en: "Paper plates" },
  },
  {
    id: "sets",
    path: ["sets"],
    name: { uk: "Набори", en: "Picnic sets" },
  },
];

export function getCategoryByPath(segments: string[]) {
  const normalized = segments.map((segment) => decodeURIComponent(segment));
  return categories.find(
    (category) =>
      category.path.length === normalized.length &&
      category.path.every((part, index) => part === normalized[index]),
  );
}

export function categoryHref(path: string[]) {
  return `/product-category/${path.join("/")}/`;
}
