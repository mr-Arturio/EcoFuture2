export const locales = ["uk", "en"] as const;

export type Locale = (typeof locales)[number];

export type LocalizedString = Record<Locale, string>;

export type ProductCategoryId = "cups" | "plates" | "sets";

export type ProductConstruction = "single-wall" | "double-wall" | "corrugated";

export type ProductImage = {
  src: string;
  sourceId: number;
};

export type Product = {
  id: string;
  sourceId: number;
  slug: string;
  categoryIds: ProductCategoryId[];
  collectionIds: string[];
  construction: ProductConstruction[];
  volumesMl: number[];
  name: LocalizedString;
  summary: LocalizedString;
  images: ProductImage[];
  sourceCategories: string[];
  specsIncomplete: boolean;
};

export type CatalogueCategory = {
  id: ProductCategoryId | string;
  path: string[];
  name: LocalizedString;
  parentId?: string;
};
