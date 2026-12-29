import { categories, getProductBySlug, products } from "@/content";
import type { Locale, Product } from "@/types/catalogue";

export const CONCEPTS = [{ id: "balanced", name: "Balanced", v: 2 }] as const;

export type ConceptId = (typeof CONCEPTS)[number]["id"];

export const SHARED_PRODUCT_SLUGS = [
  "крафтовий-стакан",
  "паперовий-стакан-піксель",
  "паперовий-стакан-емоції-помаранчеви-2",
  "паперова-тарілка-крафт",
  "набір-для-пікніку-білий",
] as const;

export const LIDS_IMAGE =
  "https://www.ecofuture.com.ua/wp-content/uploads/2025/04/lids.webp";

export const PARTNER_LOGOS = [
  { src: "/partners/aurora.png", alt: "Аврора" },
  { src: "/partners/papirus.svg", alt: "Папірус" },
  { src: "/partners/epicentr.svg", alt: "Епіцентр" },
  { src: "/partners/eko-market.png", alt: "ЕКО Маркет" },
] as const;

export function isConceptId(value: string): value is ConceptId {
  return CONCEPTS.some((concept) => concept.id === value);
}

export function conceptByV(value: number) {
  return CONCEPTS.find((concept) => concept.v === value) ?? CONCEPTS[0];
}

export function prototypeHome(concept: ConceptId) {
  return `/prototypes/${concept}/`;
}

export function prototypeCatalogue(concept: ConceptId) {
  return `/prototypes/${concept}/catalogue/`;
}

export function prototypeProduct(concept: ConceptId, slug: string) {
  return `/prototypes/${concept}/product/${slug}/`;
}

export function getSharedProducts() {
  return SHARED_PRODUCT_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    (product): product is Product => Boolean(product),
  );
}

export function getHeroProduct() {
  return getProductBySlug("крафтовий-стакан") ?? products[0];
}

export function getCollectionProducts(collectionId: string) {
  return products.filter((product) => product.collectionIds.includes(collectionId));
}

export function getProductBySlugSafe(slug: string) {
  return getProductBySlug(slug);
}

export type ProductTone = "terracotta" | "ochre" | "moss" | "forest" | "kraft";

export function productTone(product: Product): ProductTone {
  const text = `${product.name.uk} ${product.name.en}`.toLowerCase();
  if (
    /помаранч|orange|червон|red|фієста|fiesta|великдень|easter/.test(text)
  ) {
    return "terracotta";
  }
  if (/жовт|yellow|coffee|шоколад|chocolate|крафт|kraft|пікнік|picnic/.test(text)) {
    return "ochre";
  }
  if (/зелен|green|бірюз|turquoise|сова|owl|олен|deer/.test(text)) {
    return "moss";
  }
  if (/син|blue|фіолет|purple|чорн|black|сір|grey|gray|піксел|pixel/.test(text)) {
    return "forest";
  }
  return "kraft";
}

export function getPlateProducts() {
  return products.filter((product) => product.categoryIds.includes("plates"));
}

const catalogueCollections = [
  { id: "emotions", uk: "Емоції", en: "Emotions" },
  { id: "rainbow", uk: "Веселка", en: "Rainbow" },
  { id: "easter", uk: "Великдень", en: "Easter" },
  { id: "year-of-the-horse", uk: "Рік Коня", en: "Year of the Horse" },
  { id: "pixel", uk: "Піксель", en: "Pixel" },
  { id: "fiesta", uk: "Фієста", en: "Fiesta" },
  { id: "coffee", uk: "Coffee", en: "Coffee" },
  { id: "chocolate", uk: "Шоколад", en: "Chocolate" },
  { id: "owl", uk: "Сова", en: "Owl" },
  { id: "deer", uk: "Олені", en: "Deer" },
] as const;

export function getCatalogueCategoryFilters(locale: Locale) {
  return categories
    .filter((category) => !category.parentId)
    .map((category) => ({
      id: category.id,
      label: category.name[locale],
    }));
}

export function getCatalogueCollectionFilters(locale: Locale) {
  return catalogueCollections
    .filter((collection) =>
      products.some((product) => product.collectionIds.includes(collection.id)),
    )
    .map((collection) => ({
      id: collection.id,
      label: collection[locale],
    }));
}

export function shortProductCaption(name: string) {
  const match = name.match(/[“"][^”"]+[”"]\s+(.+)$/);
  if (match?.[1]) return match[1];
  const stripped = name
    .replace(/^(Паперова Тарілка|Paper Plate)\s+/i, "")
    .replace(/^[“"]|[”"]$/g, "")
    .trim();
  return stripped || name;
}

export function productImage(product: Product) {
  return product.images[0]?.src ?? "";
}

export function localized<T extends Record<Locale, string>>(
  value: T,
  locale: Locale,
) {
  return value[locale];
}

export const claims = {
  heading: {
    uk: "Виробник паперових стаканів",
    en: "Paper cup manufacturer",
  },
  liveHeading: {
    uk: "Паперовий посуд від виробника",
    en: "Paper tableware from the manufacturer",
  },
  intro: {
    uk: "Представляємо наші екологічно чисті паперові стакани: міцні, герметичні та виготовлені за сучасними технологіями!",
    en: "Our paper cups are durable, leak-resistant, and made with current production methods.",
  },
  quality: {
    uk: "Найвища Якість",
    en: "Highest quality",
  },
  range: {
    uk: "EcoFuture пропонує широкий вибір паперових стаканів, тарілок та супутніх товарів. У асортименті представлені одношарові та двошарові стакани різних об’ємів (110 мл, 175 мл, 250 мл, 340 мл, 400 мл та 500 мл). Крім того, ми також пропонуємо стакани з гофрованого картону.",
    en: "EcoFuture offers paper cups, plates, and related products, including single-wall and double-wall cups in 110 ml, 175 ml, 250 ml, 340 ml, 400 ml, and 500 ml, plus corrugated cups.",
  },
  maker: {
    uk: "Український виробник паперового посуду: стакани, тарілки, набори, кришки, супутні товари",
    en: "Ukrainian manufacturer of paper tableware: cups, plates, sets, lids, and related products",
  },
  board: {
    uk: "Високоякісний картон щільністю від 190 до 350 г/м2. Одно- або двостороннє харчове ламіноване покриття (від 15 PE до 22 PE).",
    en: "Board from 190 to 350 g/m², with one- or two-sided food-grade lamination from 15 PE to 22 PE.",
  },
  noGlue: {
    uk: "Стакани виготовляються без використання традиційних клеїв.",
    en: "Cups are produced without traditional glues.",
  },
  print: {
    uk: "Ваше Лого або Малюнок",
    en: "Your logo or artwork",
  },
  ukraine: {
    uk: "Власне Виробництво. Зроблено в Україні.",
    en: "Own production. Made in Ukraine.",
  },
  delivery: {
    uk: "Швидка Доставка. Доставка по Україні.",
    en: "Delivery across Ukraine.",
  },
  partners: {
    uk: "Наші Партнери",
    en: "Our partners",
  },
  partnersLead: {
    uk: "Пишаємось нашими партнерами та клієнтами",
    en: "We are proud of our partners and clients",
  },
  catalogueCta: {
    uk: "Каталог продукції",
    en: "Product Catalogue",
  },
  contactCta: {
    uk: "Контакти",
    en: "Contact",
  },
  wholesaleCta: {
    uk: "Запитати оптову ціну",
    en: "Request wholesale pricing",
  },
  lids: {
    uk: "Кришки та супутні товари",
    en: "Lids and related products",
  },
} as const;
