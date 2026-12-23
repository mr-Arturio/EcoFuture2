import { expect, test } from "@playwright/test";

test("prototype index redirects to the natural concept", async ({ page }) => {
  await page.goto("/prototypes/");
  await expect(page).toHaveURL(/\/prototypes\/natural\/$/);
  await expect(
    page.getByRole("heading", { name: "Виробник паперових стаканів" }),
  ).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Prototype variants" })).toBeVisible();
});

test("prototype picker keeps catalogue path and language", async ({ page }) => {
  await page.goto("/en/prototypes/balanced/catalogue/");
  await page.getByRole("button", { name: "Modern-led" }).click();
  await expect(page).toHaveURL(/\/en\/prototypes\/modern\/catalogue\/\?v=3$/);
  await expect(
    page.getByRole("heading", { name: "Product Catalogue" }),
  ).toBeVisible();
});

test("prototype pages stay noindex and production home stays the Phase 1 shell", async ({
  page,
}) => {
  await page.goto("/prototypes/modern/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );

  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Prototype variants" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Product Catalogue" })).toHaveCount(0);
  await expect(
    page.getByRole("banner").getByRole("link", { name: "Каталог продукції" }),
  ).toBeVisible();
});
