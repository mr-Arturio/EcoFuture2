import { expect, test } from "@playwright/test";

test("Ukrainian home is the default locale", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "uk");
  await expect(
    page.getByRole("heading", { name: "Виробник паперових стаканів" }),
  ).toBeVisible();
});

test("English home is served under /en/", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(
    page.getByRole("heading", { name: "Paper cup manufacturer" }),
  ).toBeVisible();
});

test("language switch keeps catalogue, category, and product paths", async ({
  page,
}) => {
  await page.goto("/shop/");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/shop\/$/);
  await expect(
    page.getByRole("heading", { name: "Product Catalogue" }),
  ).toBeVisible();

  await page.goto("/product-category/paper_cups/");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/en\/product-category\/paper_cups\/$/);

  await page.goto("/product/крафтовий-стакан/");
  await page.getByRole("link", { name: "English" }).click();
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
