import { expect, test } from "@playwright/test";

import en from "../messages/en.json";
import { darkColors, rgb } from "./colors";

const t = en.PersonalSettings.appearance;

test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "DX_LOCALE", value: "en", url: baseURL }]);
});

test("opens personal settings from the account menu", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: en.Console.account }).click();
  await page
    .getByRole("menuitem", { name: en.Console.personalSettings })
    .click();

  await expect(page).toHaveURL(/\/preferences$/);
  await expect(
    page.getByRole("heading", { name: en.PersonalSettings.title }),
  ).toBeVisible();
});

test("dark mode is kept after a reload", async ({ page }) => {
  await page.goto("/preferences");
  const scheme = page.getByRole("radiogroup", { name: t.colorScheme });
  await scheme.getByText(t.colorSchemes.dark).click();

  const html = page.locator("html");
  await expect(html).toHaveAttribute("data-mantine-color-scheme", "dark");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    rgb(darkColors.colorBgContainer),
  );

  await page.reload();
  await expect(html).toHaveAttribute("data-mantine-color-scheme", "dark");
});

test("comfortable density enlarges controls on every page", async ({
  page,
}) => {
  await page.goto("/preferences");
  const density = page.getByRole("radiogroup", { name: t.density });
  await density.getByText(t.densities.comfortable).click();
  // Wait for the saved cookie to re-render the page at the new size.
  await expect(page.locator("body")).toHaveCSS("font-size", "14px");

  await page.goto("/deployments");
  const deploy = page.getByRole("button", {
    name: en.Deployments.deployModel,
  });
  await expect(deploy).toHaveCSS("height", "36px");
  await expect(page.locator("body")).toHaveCSS("font-size", "14px");
});

test("reduce motion applies regardless of the system setting", async ({
  page,
}) => {
  await page.goto("/preferences");
  await page
    .getByRole("switch", { name: new RegExp(`^${t.reduceMotion}`) })
    .click();

  await expect(page.locator("html")).toHaveAttribute("data-motion", "reduce");
  const button = page.getByRole("button", { name: en.Console.account });
  await expect(button).toHaveCSS("transition-duration", "0s");
});
