import { expect, test } from "@playwright/test";

import en from "../messages/en.json";
import vi from "../messages/vi.json";

test("shows the Vietnamese showcase by default", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: vi.Showcase.title }),
  ).toBeVisible();
});

test("switches to English", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("combobox", { name: vi.App.language })
    .selectOption("en");
  await expect(
    page.getByRole("heading", { level: 1, name: en.Showcase.title }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
