import fs from "node:fs";

const sourcePath =
  "C:/Users/mrart/.cursor/projects/c-Users-mrart-Projects/agent-tools/d9657cea-5eae-40d4-a31d-fda2d7b8e569.txt";

const products = JSON.parse(fs.readFileSync(sourcePath, "utf8"));

const enNames = {
  2328: 'Paper Cup "Year of the Horse" Grey',
  2326: 'Paper Cup "Year of the Horse" Black',
  2208: 'Paper Cup "Easter 2"',
  2205: 'Paper Cup "Easter"',
  2192: "Kraft Paper Plate",
  2189: "White Paper Plate",
  2177: 'Paper Cup "Chocolate"',
  2172: "Kraft Picnic Set",
  2168: "White Picnic Set",
  2167: 'Paper Cup "Emotions" Purple',
  2165: 'Paper Cup "Emotions" Orange',
  2161: 'Paper Cup "Emotions" Green',
  2160: 'Paper Cup "Emotions" Blue',
  2151: 'Paper Cup "Emotions" Brown',
  2139: 'Paper Cup "Rainbow" Yellow',
  2138: 'Paper Cup "Rainbow" Turquoise',
  2133: 'Paper Cup "Coffee"',
  2128: 'Paper Cup "Pixel"',
  2114: 'Kraft Cup "Owl"',
  2102: "Kraft Cup",
  2088: 'Kraft Cup "Deer"',
  2071: 'Paper Cup "Rainbow" Red',
  2066: 'Paper Cup "Fiesta"',
};

const enSummaries = {
  2328: "Single-wall paper cup. Volumes: 110, 175, 250, 340, 400 ml.",
  2326: "Single-wall paper cup. Volumes: 110, 175, 250, 340, 400 ml.",
  2208: "Double-wall corrugated cup. Easter collection, type 2. Volumes: 110, 175, 250, 340, 400 ml.",
  2205: "Double-wall corrugated cup. Easter collection. Volumes: 110, 175, 250, 340, 400 ml.",
  2192: "Kraft paper plate. Size information is incomplete on the current website.",
  2189: "White paper plate. Size information is incomplete on the current website.",
  2177: "Double-wall corrugated cup. Volumes: 110, 175, 250, 340, 400 ml.",
  2172: "Picnic set contents are incomplete on the current website.",
  2168: "Set contents: 6 plates, diameter 230 ±15 mm; 6 cups, 250 ml; 6 forks, length 160 mm; 6 napkins.",
  2167: 'Paper cup from the "Emotions" collection. Colour: purple. Size information is incomplete on the current website.',
  2165: 'Paper cup from the "Emotions" collection. Colour: orange. Size information is incomplete on the current website.',
  2161: 'Paper cup from the "Emotions" collection. Colour: green. Size information is incomplete on the current website.',
  2160: 'Paper cup from the "Emotions" collection. Colour: blue. Size information is incomplete on the current website.',
  2151: 'Paper cup from the "Emotions" collection. Colour: brown. Size information is incomplete on the current website.',
  2139: 'Corrugated paper cup from the "Rainbow" collection. Colour: yellow. Size information is incomplete on the current website.',
  2138: 'Corrugated paper cup from the "Rainbow" collection. Colour: turquoise. Size information is incomplete on the current website.',
  2133: "Double-wall corrugated cup. Volumes: 110, 175, 250, 340, 400 ml.",
  2128: "Listed as double-wall and corrugated. Volumes: 110, 175, 250, 340, 400 ml. Also tagged as single-wall on the current website.",
  2114: "Volumes: 175 ml, 250 ml.",
  2102: "Volumes: 110 ml, 175 ml, 250 ml, 340 ml, 400 ml, 500 ml.",
  2088: "Volumes: 175 ml, 250 ml.",
  2071: 'Corrugated paper cup from the "Rainbow" collection. Colour: red. Size information is incomplete on the current website.',
  2066: "Double-wall corrugated cup. Volumes: 110, 175, 250, 340, 400 ml.",
};

function decodeSlug(slug) {
  try {
    return decodeURIComponent(slug);
  } catch {
    return slug;
  }
}

function uniqueImages(images) {
  const seen = new Set();
  const out = [];
  for (const img of images || []) {
    if (seen.has(img.src)) continue;
    seen.add(img.src);
    out.push({
      src: img.src,
      sourceId: img.id,
    });
  }
  return out;
}

function parseVolumes(text) {
  return [
    ...new Set(
      [...text.matchAll(/(\d{2,3})/g)]
        .map((match) => Number(match[1]))
        .filter((value) => [110, 175, 250, 340, 400, 500].includes(value)),
    ),
  ];
}

const collectionByCat = {
  "великодня-колекція": "easter",
  емоції: "emotions",
};

const items = products.map((product) => {
  const slug = decodeSlug(product.slug);
  const cats = (product.categories || []).map((category) =>
    decodeSlug(category.slug),
  );
  const categoryIds = [];
  if (
    cats.includes("paper_cups") ||
    cats.includes("1layer") ||
    cats.includes("2layers") ||
    cats.includes("gafro")
  ) {
    categoryIds.push("cups");
  }
  if (cats.includes("paper_plates")) categoryIds.push("plates");
  if (cats.includes("sets")) categoryIds.push("sets");

  const construction = [];
  if (cats.includes("1layer")) construction.push("single-wall");
  if (cats.includes("2layers")) construction.push("double-wall");
  if (cats.includes("gafro")) construction.push("corrugated");

  const collections = [];
  for (const category of cats) {
    if (collectionByCat[category]) collections.push(collectionByCat[category]);
  }
  if (/фієста/i.test(product.name) || slug.includes("фієста")) {
    collections.push("fiesta");
  }
  if (/піксель/i.test(product.name) || slug.includes("піксель")) {
    collections.push("pixel");
  }
  if (/веселка/i.test(product.name)) collections.push("rainbow");
  if (/рік коня/i.test(product.name)) collections.push("year-of-the-horse");
  if (/coffee/i.test(product.name)) collections.push("coffee");
  if (/шоколад/i.test(product.name)) collections.push("chocolate");
  if (/сова/i.test(product.name)) collections.push("owl");
  if (/олені/i.test(product.name)) collections.push("deer");

  const summaryUk = (product.short_description || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return {
    id: String(product.id),
    sourceId: product.id,
    slug,
    categoryIds,
    collectionIds: [...new Set(collections)],
    construction,
    volumesMl: parseVolumes(summaryUk),
    name: { uk: product.name, en: enNames[product.id] },
    summary: { uk: summaryUk, en: enSummaries[product.id] },
    images: uniqueImages(product.images),
    sourceCategories: cats,
    specsIncomplete:
      /Розміри:\s*$/i.test(summaryUk) ||
      /Розмір:\s*$/i.test(summaryUk) ||
      /Тарілки\s*[–-]\s*$/i.test(summaryUk) ||
      product.id === 2172 ||
      product.id === 2192 ||
      product.id === 2189,
  };
});

const file = `import type { Product } from "@/types/catalogue";

export const products: Product[] = ${JSON.stringify(items, null, 2)};
`;

fs.mkdirSync("C:/Users/mrart/Projects/EcoFuture/src/content", {
  recursive: true,
});
fs.writeFileSync(
  "C:/Users/mrart/Projects/EcoFuture/src/content/products.ts",
  file,
);
console.log(`wrote ${items.length} products`);
