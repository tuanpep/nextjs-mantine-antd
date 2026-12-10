import { expect, test } from "@playwright/test";

import en from "../messages/en.json";
import { lightColors, rgb } from "./colors";

const primary = rgb(lightColors.colorPrimary);

test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "DX_LOCALE", value: "en", url: baseURL }]);
});

test("uses 32px controls with the brand primary", async ({ page }) => {
  await page.goto("/deployments");

  const deploy = page.getByRole("button", {
    name: en.Deployments.deployModel,
  });
  await expect(deploy).toHaveCSS("background-color", primary);
  await expect(deploy).toHaveCSS("height", "32px");
  await expect(deploy).toHaveCSS("border-radius", "4px");

  const search = page.getByRole("textbox", { name: en.Deployments.search });
  await expect(search).toHaveCSS("height", "32px");
  await search.focus();
  await expect(search).toHaveCSS("border-color", primary);
});

test("the compact language selector has a visible keyboard focus border", async ({
  page,
}) => {
  await page.goto("/");

  const selector = page.getByRole("combobox", { name: en.App.language });
  await expect(selector).toBeEnabled();
  await expect(selector).toHaveCSS("height", "24px");

  // Reach the selector with the keyboard rather than focusing it programmatically.
  for (
    let i = 0;
    i < 10 &&
    !(await selector.evaluate((element) => element === document.activeElement));
    i++
  ) {
    await page.keyboard.press("Tab");
  }
  await expect(selector).toBeFocused();
  await expect(selector).toHaveCSS("border-color", primary);
  await expect(selector).not.toHaveCSS("border-width", "0px");
  await expect(selector).not.toHaveCSS("border-style", "none");
});

test("dialogs use the console radius and outlined default buttons", async ({
  page,
}) => {
  await page.goto("/deployments");
  await page.getByRole("button", { name: en.Deployments.deployModel }).click();

  const dialog = page.getByRole("dialog", {
    name: en.Deployments.form.title,
  });
  await expect(dialog).toHaveCSS("border-radius", "8px");

  const cancel = dialog.getByRole("button", {
    name: en.Deployments.form.cancel,
  });
  await expect(cancel).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(cancel).toHaveCSS("padding-inline-start", "11px");
  await expect(cancel).toHaveCSS("font-weight", "600");
  await cancel.hover();
  await expect(cancel).toHaveCSS("border-color", primary);
  await expect(cancel).toHaveCSS(
    "color",
    rgb(lightColors.colorPrimaryTextHover),
  );
  await expect(cancel).toHaveCSS("background-color", "rgb(255, 255, 255)");

  const segmented = dialog.locator(".mantine-SegmentedControl-root");
  await expect(segmented).toHaveCSS("height", "32px");
  await expect(
    segmented.locator(".mantine-SegmentedControl-indicator"),
  ).toHaveCSS("background-color", primary);
  const [trackWidth, bodyWidth] = await segmented.evaluate((element) => [
    element.getBoundingClientRect().width,
    element.parentElement?.getBoundingClientRect().width ?? 0,
  ]);
  expect(trackWidth).toBeLessThan(bodyWidth);

  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("marks the current page with a neutral fill and brand bar", async ({
  page,
}) => {
  await page.goto("/deployments");
  const current = page.getByRole("link", {
    name: en.Console.nav.deployments,
    exact: true,
  });
  await expect(current).toHaveAttribute("aria-current", "page");
  await expect(current).toHaveCSS(
    "background-color",
    rgb(lightColors.colorFillSelected),
  );
  const bar = await current.evaluate(
    (element) => getComputedStyle(element, "::before").backgroundColor,
  );
  expect(bar).toBe(primary);
});
