import { expect, test } from "@playwright/test";

test("prototype index redirects to the balanced concept", async ({ page }) => {
  await page.goto("/prototypes/");
  await expect(page).toHaveURL(/\/prototypes\/balanced\/$/);
  await expect(
    page.getByRole("heading", { name: "Виробник паперових стаканів" }),
  ).toBeVisible();
  await expect(
    page.getByRole("navigation", { name: "Prototype variants" }),
  ).toHaveCount(0);
});

test("balanced catalogue filter stays on the balanced path", async ({
  page,
}) => {
  await page.goto("/en/prototypes/balanced/catalogue/?filter=plates");
  await expect(page).toHaveURL(
    /\/en\/prototypes\/balanced\/catalogue\/\?filter=plates$/,
  );
  await expect(
    page.getByRole("heading", { name: "Product Catalogue" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Paper plates" }),
  ).toHaveAttribute("aria-current", "page");
  await expect(
    page.getByRole("link", { name: "Kraft Paper Plate" }),
  ).toBeVisible();
});

test("retired prototype concepts are not found", async ({ page }) => {
  for (const path of [
    "/prototypes/modern/",
    "/prototypes/natural/",
    "/prototypes/hybrid/",
  ]) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
  }
});

test("prototype pages stay noindex and production home uses the site chrome", async ({
  page,
}) => {
  await page.goto("/prototypes/balanced/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );

  await page.goto("/");
  await expect(
    page.getByRole("navigation", { name: "Prototype variants" }),
  ).toHaveCount(0);
  await expect(
    page
      .getByRole("navigation", { name: "Основна навігація" })
      .getByRole("link", { name: "Продукція" }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Основна навігація" })
      .getByRole("link", { name: "Про нас" }),
  ).toBeVisible();
  await expect(page.locator("#about")).toBeVisible();
  await expect(page.locator("#about").getByText("Про нас")).toBeVisible();
});
