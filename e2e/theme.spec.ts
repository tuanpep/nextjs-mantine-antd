import { expect, test } from "@playwright/test";

import vi from "../messages/vi.json";

test("keeps the primary color and default button dimensions", async ({
  page,
}) => {
  await page.goto("/components");

  const primary = page.getByRole("button", { name: "Primary" });
  const defaultButton = page.getByRole("button", {
    name: "Default",
    exact: true,
  });

  await expect(primary).toHaveCSS("background-color", "rgb(22, 119, 255)");
  for (const button of [primary, defaultButton]) {
    await expect(button).toHaveCSS("height", "32px");
    await expect(button).toHaveCSS("border-radius", "6px");
  }
});

test("the compact language selector has a visible keyboard focus border", async ({
  page,
}) => {
  await page.goto("/");

  const selector = page.getByRole("combobox");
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
  await expect(selector).toHaveCSS("border-color", "rgb(22, 119, 255)");
  await expect(selector).not.toHaveCSS("border-width", "0px");
  await expect(selector).not.toHaveCSS("border-style", "none");
});

test("preview uses Ant-style button and form states at a narrow viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/components");

  const button = page.getByRole("button", { name: "Default", exact: true });
  await expect(button).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(button).toHaveCSS("padding-inline-start", "15px");
  await button.hover();
  await expect(button).toHaveCSS("border-color", "rgb(64, 150, 255)");
  const disabled = page.getByRole("button", { name: "Disabled" });
  await expect(disabled).toBeDisabled();
  await expect(disabled).toHaveCSS("border-color", "rgb(217, 217, 217)");

  const input = page.getByRole("textbox", { name: "Project name" });
  await input.focus();
  await expect(input).toHaveCSS("border-color", "rgb(22, 119, 255)");
  await expect(input).not.toHaveCSS("box-shadow", "none");

  const checkbox = page.getByRole("checkbox", { name: "Email updates" });
  await expect(checkbox).toHaveCSS("width", "16px");
  await checkbox.check();
  await expect(checkbox).toBeChecked();

  const hasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(hasHorizontalOverflow).toBe(false);
});

test("preview dropdown, tabs, and dialog keep their Mantine interactions", async ({
  page,
}) => {
  await page.goto("/components");
  await expect(
    page.getByRole("combobox", { name: vi.App.language }),
  ).toBeEnabled();
  const select = page.getByRole("combobox", { name: "Status" });
  await select.click();
  const selected = page.getByRole("option", { name: "Open" });
  await expect(selected).toHaveAttribute("aria-selected", "true");
  await expect(selected).toHaveCSS("min-height", "32px");
  await page.getByRole("option", { name: "Closed" }).click();
  await expect(select).toHaveValue("Closed");

  const active = page.getByRole("tab", { name: "Active" });
  await expect(active).toHaveCSS("color", "rgb(22, 119, 255)");
  await active.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Archived" })).toHaveAttribute(
    "aria-selected",
    "true",
  );

  const opener = page.getByRole("button", { name: "Open dialog" });
  await opener.click();
  const dialog = page.getByRole("dialog", { name: "Project settings" });
  await expect(dialog).toHaveCSS("border-radius", "8px");
  const closeButton = dialog.getByRole("button", {
    name: "Close",
    exact: true,
  });
  await closeButton.hover();
  await expect(closeButton).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0.06)",
  );
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test("preview applies shared feedback and navigation styling", async ({
  page,
}) => {
  await page.goto("/components");
  await expect(
    page.getByRole("combobox", { name: vi.App.language }),
  ).toBeEnabled();
  const toggle = page.getByRole("switch", { name: "Public link" });
  await toggle.press("Space");
  await expect(toggle).toBeChecked();

  const accordion = page.getByRole("button", { name: "Project details" });
  await expect(accordion).toHaveCSS(
    "background-color",
    "rgba(0, 0, 0, 0.02)",
  );
  await accordion.press("Enter");
  await expect(accordion).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByText("Visible to all team members.")).toBeVisible();

  await expect(
    page.getByRole("alert").filter({ hasText: "Project ready" }),
  ).toHaveCSS("border-radius", "8px");
});
