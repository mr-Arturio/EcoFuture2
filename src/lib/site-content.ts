import {
  categories,
  getProductBySlug,
  getProductsByCategoryPath,
  productHref,
  products,
} from "@/content";
import { categoryHref } from "@/content/categories";
import type { Locale, Product } from "@/types/catalogue";

export const SHARED_PRODUCT_SLUGS = [
  "крафтовий-стакан",
  "паперовий-стакан-піксель",
  "паперовий-стакан-емоції-помаранчеви-2",
  "паперова-тарілка-крафт",
  "набір-для-пікніку-білий",
] as const;

export const LIDS_IMAGE = "/products/lids.webp";

export const PARTNER_LOGOS = [
  { src: "/partners/aurora.png", alt: "Аврора" },
  { src: "/partners/papirus.svg", alt: "Папірус" },
  { src: "/partners/epicentr.svg", alt: "Епіцентр" },
  { src: "/partners/eko-market.png", alt: "ЕКО Маркет" },
] as const;

export const CATALOGUE_COLLECTIONS = [
  {
    id: "emotions",
    uk: "Емоції",
    en: "Emotions",
    href: categoryHref(["paper_cups", "емоції"]),
  },
  {
    id: "rainbow",
    uk: "Веселка",
    en: "Rainbow",
    href: "/shop/?collection=rainbow",
  },
  {
    id: "easter",
    uk: "Великдень",
    en: "Easter",
    href: categoryHref(["paper_cups", "великодня-колекція"]),
  },
  {
    id: "year-of-the-horse",
    uk: "Рік Коня",
    en: "Year of the Horse",
    href: "/shop/?collection=year-of-the-horse",
  },
  { id: "pixel", uk: "Піксель", en: "Pixel", href: "/shop/?collection=pixel" },
  {
    id: "fiesta",
    uk: "Фієста",
    en: "Fiesta",
    href: "/shop/?collection=fiesta",
  },
  {
    id: "coffee",
    uk: "Coffee",
    en: "Coffee",
    href: "/shop/?collection=coffee",
  },
  {
    id: "chocolate",
    uk: "Шоколад",
    en: "Chocolate",
    href: "/shop/?collection=chocolate",
  },
  { id: "owl", uk: "Сова", en: "Owl", href: "/shop/?collection=owl" },
  { id: "deer", uk: "Олені", en: "Deer", href: "/shop/?collection=deer" },
] as const;

export type ProductTone = "terracotta" | "ochre" | "moss" | "forest" | "kraft";

export function getSharedProducts() {
  return SHARED_PRODUCT_SLUGS.map((slug) => getProductBySlug(slug)).filter(
    (product): product is Product => Boolean(product),
  );
}

export function getCollectionProducts(collectionId: string) {
  return products.filter((product) =>
    product.collectionIds.includes(collectionId),
  );
}

export function getPlateProducts() {
  return products.filter((product) => product.categoryIds.includes("plates"));
}

export function productTone(product: Product): ProductTone {
  const text = `${product.name.uk} ${product.name.en}`.toLowerCase();
  if (/помаранч|orange|червон|red|фієста|fiesta|великдень|easter/.test(text)) {
    return "terracotta";
  }
  if (
    /жовт|yellow|coffee|шоколад|chocolate|крафт|kraft|пікнік|picnic/.test(text)
  ) {
    return "ochre";
  }
  if (/зелен|green|бірюз|turquoise|сова|owl|олен|deer/.test(text)) {
    return "moss";
  }
  if (
    /син|blue|фіолет|purple|чорн|black|сір|grey|gray|піксел|pixel/.test(text)
  ) {
    return "forest";
  }
  return "kraft";
}

export function asLocale(value: string | undefined): Locale {
  return value === "en" ? "en" : "uk";
}

export function productName(product: Product, locale: string | undefined) {
  const key = asLocale(locale);
  return product.name[key] || product.name.uk || product.name.en || "";
}

export function productImage(product: Product) {
  return product.images[0]?.src ?? "";
}

export function shortProductCaption(name: string | undefined) {
  if (!name) return "";
  const match = name.match(/[“"][^”"]+[”"]\s+(.+)$/);
  if (match?.[1]) return match[1];
  const stripped = name
    .replace(/^(Паперова Тарілка|Paper Plate)\s+/i, "")
    .replace(/^[“"]|[”"]$/g, "")
    .trim();
  return stripped || name;
}

export function getCatalogueCategoryFilters(locale: Locale) {
  return categories.map((category) => ({
    id: category.id,
    label: category.name[locale],
    href: categoryHref(category.path),
  }));
}

export function getCatalogueCollectionFilters(locale: Locale) {
  return CATALOGUE_COLLECTIONS.filter((collection) =>
    products.some((product) => product.collectionIds.includes(collection.id)),
  ).map((collection) => ({
    id: collection.id,
    label: collection[locale],
    href: collection.href,
  }));
}

export function collectionIdFromSearch(value: string | string[] | undefined) {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return null;
  return CATALOGUE_COLLECTIONS.some((collection) => collection.id === raw)
    ? raw
    : null;
}

export function usableSummary(product: Product, locale: Locale) {
  const text = product.summary[locale].trim();
  if (!text) return null;
  if (/[:：–-]\s*$/.test(text)) return null;
  if (/incomplete|need confirmation|потребують підтвердження/i.test(text))
    return null;
  return text;
}

export function constructionLabel(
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

export function productCountLabel(count: number, locale: Locale) {
  if (locale === "en") return count === 1 ? "product" : "products";
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "товар";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "товари";
  return "товарів";
}

export function productCue(product: Product, locale: Locale) {
  if (product.collectionIds[0]) {
    const collection = CATALOGUE_COLLECTIONS.find(
      (item) => item.id === product.collectionIds[0],
    );
    if (collection) return collection[locale];
  }
  if (product.construction[0]) {
    return constructionLabel(locale, product.construction[0]);
  }
  if (product.categoryIds.includes("plates")) {
    return locale === "uk" ? "Тарілки" : "Paper plates";
  }
  if (product.categoryIds.includes("sets")) {
    return locale === "uk" ? "Набори" : "Picnic sets";
  }
  return locale === "uk" ? "Стакани" : "Paper cups";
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
  aboutCta: {
    uk: "Про нас",
    en: "About",
  },
  priceCta: {
    uk: "Завантажити прайс",
    en: "Download price list",
  },
  wholesaleCta: {
    uk: "Запитати оптову ціну",
    en: "Request wholesale pricing",
  },
  lids: {
    uk: "Кришки та супутні товари",
    en: "Lids and related products",
  },
  aboutTitle: {
    uk: "Про нас",
    en: "About us",
  },
  aboutLead: {
    uk: "Український виробник паперового посуду: стакани, тарілки, набори, кришки, супутні товари",
    en: "Ukrainian manufacturer of paper tableware: cups, plates, sets, lids, and related products",
  },
  aboutWarehouse: {
    uk: "Уся наша вироблена продукція ретельно зберігається на нашому спеціальному складі, що гарантує швидку та надійну доставку. Кожен товар проходить перевірку перед тим, як потрапити на полиці, що забезпечує лише найкращу якість для наших клієнтів. Керуючи нашим складом, ми оптимізуємо логістику та скорочуємо непотрібні витрати, що дозволяє нам зекономити ваші кошти. Це гарантує, що наші продукти є не лише першокласними, але й конкурентоспроможними за ціною. Обирайте нас за Якість, Ефективність, та Доступніст.",
    en: "All manufactured products are stored in our dedicated warehouse, which supports fast and reliable delivery. Every item is checked before it reaches the shelf. Warehouse handling is organised to reduce unnecessary cost, so the products stay competitive in price. Choose us for quality, efficiency, and accessibility.",
  },
  aboutCups: {
    uk: "Наші паперові стакани розроблені таким чином, щоб бути практичними та відповідати екологічним нормам. Вони виготовляються з використанням новітнього обладнання для забезпечення надійності, високої якості та захисту від протікання, без використання традиційних клеїв.",
    en: "Our paper cups are designed to be practical and to meet environmental requirements. They are produced with current equipment for reliability, quality, and leak protection, without traditional glues.",
  },
  aboutBoard: {
    uk: "Що відрізняє наші паперові стакани, так це використання високоякісного картону щільністю від 190 до 350 г/м2, що забезпечує виняткову міцність і довговічність. Наші стакани мають одно- або двостороннє харчове ламіноване покриття (від 15 PE до 22 PE), що забезпечує безпеку та якість ваших напоїв.",
    en: "Our paper cups use board from 190 to 350 g/m² for strength and durability, with one- or two-sided food-grade lamination from 15 PE to 22 PE.",
  },
  aboutClose: {
    uk: "Обирайте наші паперові стакани для більш екологічного, міцнішого та надійнішого рішення для ваших потреб!",
    en: "Choose our paper cups for a more environmentally considered, stronger, and more reliable option.",
  },
} as const;

export const homeContent = {
  heroCta: {
    uk: "Зв’язатися",
    en: "Contact",
  },
  view: {
    uk: "Переглянути",
    en: "View",
  },
  newProducts: {
    uk: "Новий Товар",
    en: "New products",
  },
  newProductsLead: {
    uk: "До Вашої уваги наші Новинки",
    en: "Our latest products",
  },
  orderTitle: {
    uk: "Для замовлення дзвоніть або пишіть",
    en: "Call or write to place an order",
  },
  qualityLead: {
    uk: "EcoFuture пропонує широкий вибір паперових стаканів, тарілок та супутніх товарів для задоволення ваших конкретних потреб. У асортименті нашої продукції представлені одношарові та двошарові стакани різних об’ємів (110 мл, 175 мл, 250 мл, 340 мл, 400 мл та 500 мл). Крім того, ми також пропонуємо стакани з гофрованого картону, виготовлені з найкращого харчового картону від авторитетних виробників у всьому світі, включаючи Європу, Україну та Китай. Обравши EcoFuture, ви обираєте якість і різноманітність.",
    en: "EcoFuture offers a wide range of paper cups, plates, and related products for specific needs. The range includes single-wall and double-wall cups in 110 ml, 175 ml, 250 ml, 340 ml, 400 ml, and 500 ml. We also offer corrugated cups made from food-grade board from established producers in Europe, Ukraine, and China. Choosing EcoFuture means choosing quality and variety.",
  },
  contactsTitle: {
    uk: "Наші Контакти",
    en: "Our contacts",
  },
  findUs: {
    uk: "Як нас знайти:",
    en: "How to find us",
  },
  mapCta: {
    uk: "Відкрити на карті",
    en: "Open map",
  },
  related: {
    uk: "Супутні товари",
    en: "Related products",
  },
  cupsCopy: {
    uk: "Представляємо наші екологічно чисті паперові стакани: міцні, герметичні та виготовлені за сучасними технологіями!",
    en: "Our paper cups are durable, leak-resistant, and made with current production methods.",
  },
  platesCopy: {
    uk: "Тарілки виготовлені з високоякісного картону. Міцні та герметичні. Підходять як для холодних так і для гарячих страв.",
    en: "The plates are made from high-quality board. They are durable and leak-resistant, and suitable for cold and hot food.",
  },
  setsCopy: {
    uk: "Набори для пікніку та не тільки. В коплекті наші міцні та герметичні стакани разом з тарілками, дерев'яні виделки та серветки.",
    en: "Picnic sets and more. Each set includes our durable, leak-resistant cups with plates, wooden forks, and napkins.",
  },
} as const;

export const HOME_BENEFITS = [
  {
    title: { uk: "Широкий Асортимент", en: "Wide range" },
    text: { uk: "Продукція на Ваш смак", en: "Products for your taste" },
  },
  {
    title: { uk: "Унікальний Дизайн", en: "Unique design" },
    text: { uk: "Ваше Лого або Малюнок", en: "Your logo or artwork" },
  },
  {
    title: { uk: "Власне Виробництво", en: "Own production" },
    text: { uk: "Зроблено в Україні", en: "Made in Ukraine" },
  },
  {
    title: { uk: "Швидка Доставка", en: "Fast delivery" },
    text: { uk: "Доставка по Україні", en: "Delivery across Ukraine" },
  },
] as const;

export const HOME_CATEGORY_CARDS = [
  {
    id: "cups",
    href: categoryHref(["paper_cups"]),
    image: "/home/category-cups.webp",
    title: { uk: "Стакани", en: "Paper cups" },
    text: homeContent.cupsCopy,
  },
  {
    id: "plates",
    href: categoryHref(["paper_plates"]),
    image: "/home/category-plates.webp",
    title: { uk: "Тарілки", en: "Paper plates" },
    text: homeContent.platesCopy,
  },
  {
    id: "sets",
    href: categoryHref(["sets"]),
    image: "/home/category-sets.webp",
    title: { uk: "Набори", en: "Picnic sets" },
    text: homeContent.setsCopy,
  },
] as const;

export const HOME_COLLECTION_CARDS = [
  {
    id: "easter",
    href: categoryHref(["paper_cups", "великодня-колекція"]),
    image: "/home/collection-easter.webp",
    title: { uk: "Великодня колекція", en: "Easter collection" },
    text: {
      uk: "Яскравий, святковий мотив в поєднанні з високою якістю задовольнять Ваші потреби!",
      en: "A bright festive motif combined with high quality.",
    },
  },
  {
    id: "emotions",
    href: categoryHref(["paper_cups", "емоції"]),
    image: "/home/collection-emotions.jpg",
    title: { uk: 'Колекція "Емоції"', en: "Emotions collection" },
    text: {
      uk: "Сучасний дизайн та яскраві кольори ідельно підійдуть для Ваших нопоїв та гарантують гарний настрій!",
      en: "Modern design and bright colours for drinks and a good mood.",
    },
  },
  {
    id: "fiesta",
    href: productHref("фієста"),
    image: "/home/collection-fiesta.jpg",
    title: { uk: 'Колекція "Фієста"', en: "Fiesta collection" },
    text: {
      uk: "Якісний друк та найвища якість продукції підійдуть для гарячих та холодних нопоїв.",
      en: "Quality print for hot and cold drinks.",
    },
  },
  {
    id: "pixel",
    href: productHref("паперовий-стакан-піксель"),
    image: "/home/collection-pixel.jpg",
    title: { uk: 'Колекція "Піксель"', en: "Pixel collection" },
    text: {
      uk: "Цікавий та унікальний візерунок в поєднянні з високою якість та доступною ціною.",
      en: "A distinctive pattern with high quality.",
    },
  },
] as const;

const CATEGORY_TREE_ORDER = [
  "cups",
  "cups-corrugated",
  "cups-double-wall",
  "cups-single-wall",
  "collection-emotions",
  "collection-easter",
  "plates",
  "sets",
] as const;

export function getCatalogueCategoryTree(locale: Locale) {
  return CATEGORY_TREE_ORDER.map((id) => {
    const category = categories.find((item) => item.id === id);
    if (!category) return null;
    return {
      id: category.id,
      label: category.name[locale],
      href: categoryHref(category.path),
      count: getProductsByCategoryPath(category.path).length,
      nested: Boolean(category.parentId),
    };
  }).filter((item): item is NonNullable<typeof item> => Boolean(item));
}

export function getRelatedProducts(product: Product, limit = 3) {
  const sameCollection = products.filter(
    (item) =>
      item.id !== product.id &&
      item.collectionIds.some((id) => product.collectionIds.includes(id)),
  );
  const sameCategory = products.filter(
    (item) =>
      item.id !== product.id &&
      item.categoryIds.some((id) => product.categoryIds.includes(id)) &&
      !sameCollection.some((related) => related.id === item.id),
  );
  return [...sameCollection, ...sameCategory].slice(0, limit);
}

export function getProductCategoryLinks(product: Product, locale: Locale) {
  return categories
    .filter((category) => {
      if (category.path.length === 1) {
        if (category.id === "cups") return product.categoryIds.includes("cups");
        if (category.id === "plates")
          return product.categoryIds.includes("plates");
        if (category.id === "sets") return product.categoryIds.includes("sets");
      }
      const leaf = category.path[category.path.length - 1];
      return Boolean(leaf && product.sourceCategories.includes(leaf));
    })
    .map((category) => ({
      id: category.id,
      label: category.name[locale],
      href: categoryHref(category.path),
    }));
}
