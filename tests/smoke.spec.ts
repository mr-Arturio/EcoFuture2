import { expect, test } from "@playwright/test";

test("Ukrainian home is the default locale", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(
    page.getByRole("heading", { name: "Паперовий посуд від виробника" }),
  ).toBeVisible();
  await expect(
    page.locator('.balanced-stack img[alt="Крафтовий Стакан"]'),
  ).toBeVisible();
  await expect(
    page.locator('.balanced-stack img[alt="Паперовий Стакан “Піксель”"]'),
  ).toBeVisible();
  await expect(
    page.locator(
      '.balanced-stack img[alt="Паперовий стакан “Емоції” помаранчевий"]',
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Стакани", exact: true }),
  ).toBeVisible();
  await expect(
    page.locator('.site-category-grid img[alt="Стакани"]'),
  ).toBeVisible();
  await expect(
    page.locator('.site-category-grid img[alt="Тарілки"]'),
  ).toBeVisible();
  await expect(
    page.locator('.site-category-grid img[alt="Набори"]'),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Новий Товар" }),
  ).toBeVisible();
  await expect(
    page.locator('.site-collection-grid img[alt="Великодня колекція"]'),
  ).toBeVisible();
  await expect(
    page.locator('.site-collection-grid img[alt="Колекція \\"Емоції\\""]'),
  ).toBeVisible();
  await expect(
    page.locator('.site-collection-grid img[alt="Колекція \\"Фієста\\""]'),
  ).toBeVisible();
  await expect(
    page.locator('.site-collection-grid img[alt="Колекція \\"Піксель\\""]'),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Великодня колекція" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: 'Колекція "Емоції"' }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: 'Колекція "Фієста"' }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: 'Колекція "Піксель"' }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Паперовий Стакан “Рік Коня” сірий" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: "Паперовий Стакан “Рік Коня” чорний" }),
  ).toHaveCount(0);
  await expect(page.locator("#about")).toBeVisible();
  await page.getByRole("button", { name: "Категорії продукції" }).focus();
  await expect(
    page
      .getByRole("navigation", { name: "Основна навігація" })
      .getByRole("link", { name: "Стакани" }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(
    page
      .getByRole("navigation", { name: "Основна навігація" })
      .getByRole("link", { name: "Стакани" }),
  ).toBeHidden();
  await expect(
    page.getByRole("button", { name: "Категорії продукції" }),
  ).toHaveAttribute("aria-expanded", "false");
});

test("English home is served under /en/", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", {
      name: "Paper tableware from the manufacturer",
    }),
  ).toBeVisible();
});

test("language switch keeps catalogue, category, and product paths", async ({
  page,
}) => {
  await page.goto("/shop/");
  await page
    .getByRole("navigation", { name: "Мова" })
    .getByRole("link", { name: "EN" })
    .click();
  await expect(page).toHaveURL(/\/en\/shop\/$/);
  await expect(
    page.getByRole("heading", { name: "Product Catalogue" }),
  ).toBeVisible();

  await page.goto("/product-category/paper_cups/");
  await page
    .getByRole("navigation", { name: "Мова" })
    .getByRole("link", { name: "EN" })
    .click();
  await expect(page).toHaveURL(/\/en\/product-category\/paper_cups\/$/);

  await page.goto("/product/крафтовий-стакан/");
  await page
    .getByRole("navigation", { name: "Мова" })
    .getByRole("link", { name: "EN" })
    .click();
  await expect
    .poll(() => decodeURIComponent(new URL(page.url()).pathname))
    .toBe("/en/product/крафтовий-стакан/");
  await expect(page.getByRole("heading", { name: "Kraft Cup" })).toBeVisible();
});

test("legacy Woo leftovers return the planned status codes", async ({
  request,
}) => {
  const gone = await request.get("/cart/");
  expect(gone.status()).toBe(410);

  const about = await request.get("/about-us/");
  expect(about.status()).toBe(404);

  const contact = await request.get("/contact-us/", { maxRedirects: 0 });
  expect(contact.status()).toBe(308);
  expect(contact.headers().location).toMatch(/\/contact\/$/);
});

test("unfinished environments stay noindex", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Disallow: /");
});
