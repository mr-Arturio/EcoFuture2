import { expect, test } from "@playwright/test";

test("catalogue shows the full product grid and category filters", async ({
  page,
}) => {
  await page.goto("/shop/");
  await expect(
    page.getByRole("heading", { name: "Каталог продукції" }),
  ).toBeVisible();
  await expect(
    page.locator('a.balanced-card[data-product-slug="крафтовий-стакан"]'),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Паперова Тарілка “Крафт”" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Категорії" })
    .getByRole("link", { name: "Тарілки" })
    .click();
  await expect(page).toHaveURL(/\/product-category\/paper_plates\/$/);
  await expect(page.getByRole("heading", { name: "Тарілки" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Паперова Тарілка “Крафт”" }),
  ).toBeVisible();
  await expect(
    page.locator('a.balanced-card[data-product-slug="крафтовий-стакан"]'),
  ).toHaveCount(0);

  await page.goto("/shop/?collection=rainbow");
  await expect(
    page
      .getByRole("navigation", { name: "Колекції" })
      .getByRole("link", { name: "Веселка", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator("a.balanced-card")).toHaveCount(23);
  await expect(page.locator("a.balanced-card:visible")).not.toHaveCount(0);
  await expect(
    page.locator('a.balanced-card[data-product-slug="крафтовий-стакан"]'),
  ).toBeHidden();
});

test("product back link returns to the catalogue context", async ({ page }) => {
  await page.goto("/product-category/paper_plates/");
  await page.getByRole("link", { name: "Паперова Тарілка “Крафт”" }).click();
  await expect(
    page.getByRole("heading", { name: "Паперова Тарілка “Крафт”" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Назад до каталогу" }).click();
  await expect(page).toHaveURL(/\/product-category\/paper_plates\/$/);

  await page.goto("/shop/?collection=rainbow");
  await expect(
    page
      .getByRole("navigation", { name: "Колекції" })
      .getByRole("link", { name: "Веселка", exact: true }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator("a.balanced-card")).toHaveCount(23);
  const rainbowCard = page.locator(
    'a.balanced-card[data-product-slug="паперовий-стакан-веселка-жовтий"]',
  );
  await expect(rainbowCard).toHaveAttribute(
    "href",
    /collection%3Drainbow|collection=rainbow/,
  );
  await rainbowCard.click();
  await expect
    .poll(() => new URL(page.url()).searchParams.get("from"))
    .toBe("/shop/?collection=rainbow");
  await expect(page.locator(".site-product-row a.balanced-card")).toHaveCount(
    3,
  );
  const related = page.locator(".site-product-row a.balanced-card").first();
  await expect(related).toHaveAttribute(
    "href",
    /collection%3Drainbow|collection=rainbow/,
  );
  await related.click();
  await expect
    .poll(() => new URL(page.url()).searchParams.get("from"))
    .toBe("/shop/?collection=rainbow");
  await page.getByRole("link", { name: "Назад до каталогу" }).click();
  await expect(page).toHaveURL(/\/shop\/\?collection=rainbow$/);

  await page.goto("/product/крафтовий-стакан/");
  await page.getByRole("link", { name: "Назад до каталогу" }).click();
  await expect(page).toHaveURL(/\/shop\/$/);
});

test("product page offers order phone, gallery, and related products", async ({
  page,
}) => {
  await page.goto("/product/крафтовий-стакан/");
  await expect(
    page.getByRole("heading", { name: "Крафтовий Стакан" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "+38 (068) 974 30 40" }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Крафтовий Стакан 2" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Крафтовий Стакан 2" }).click();
  await expect(
    page.getByRole("heading", { name: "Супутні товари" }),
  ).toBeVisible();
});
