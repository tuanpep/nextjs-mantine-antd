import { expect, test } from "@playwright/test";

import en from "../messages/en.json";
import vi from "../messages/vi.json";

const projectName = "Support Copilot";

test("shows the Vietnamese console by default", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: projectName }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: vi.Console.nav.deployments, exact: true }),
  ).toBeVisible();
});

test("switches to English", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("combobox", { name: vi.App.language })
    .selectOption("en");
  await expect(
    page.getByRole("link", { name: en.Console.nav.deployments, exact: true }),
  ).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});
