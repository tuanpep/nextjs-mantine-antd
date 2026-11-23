import { expect, test } from "@playwright/test";

import en from "../messages/en.json";
import vi from "../messages/vi.json";

const { forms, dashboard, list, conversation } = en.Showcase;

test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "DX_LOCALE", value: "en", url: baseURL }]);
});

test("opens the showcase at home and navigates between the four examples", async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto("/");
  await expect(
    page.getByRole("heading", { level: 1, name: en.Showcase.title }),
  ).toBeVisible();
  const projectCardIcon = page.locator(".mantine-ThemeIcon-root").first();
  await expect(projectCardIcon).toHaveCSS("width", "32px");
  await expect(projectCardIcon).toHaveCSS("height", "32px");
  await page.getByRole("link", { name: "Open Project settings" }).click();
  const nav = page.getByRole("navigation", { name: en.Showcase.navigation });
  const pages = [
    ["forms", forms.title],
    ["dashboard", dashboard.title],
    ["list", list.title],
    ["conversation", conversation.title],
  ];
  for (const [path, title] of pages) {
    const link = nav.getByRole("link", { name: title, exact: true });
    if (title !== forms.title) await link.click();
    await expect(page).toHaveURL(`/showcase/${path}`, { timeout: 15_000 });
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
    await expect(link).toHaveAttribute("aria-current", "page");
  }
  await nav.getByRole("link", { name: en.Showcase.components }).click();
  await expect(page).toHaveURL("/components", { timeout: 15_000 });
  await expect(page.getByRole("main")).toHaveCount(1);
  await expect(
    nav.getByRole("link", { name: en.Showcase.components }),
  ).toHaveAttribute("aria-current", "page");
  await nav.getByRole("link", { name: en.Showcase.title, exact: true }).click();
  await expect(page).toHaveURL("/");
});

test("redirects the previous showcase index to home", async ({ page }) => {
  await page.goto("/showcase");
  await expect(page).toHaveURL("/");
  await expect(
    page.getByRole("heading", { level: 1, name: en.Showcase.title }),
  ).toBeVisible();
});

test("mobile navigation closes on Escape and after choosing a page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: en.Showcase.openNavigation });
  const drawer = page.getByRole("dialog", { name: en.Showcase.navigation });
  await expect(menu).toHaveCSS("width", "32px");
  await expect(menu).toHaveCSS("height", "32px");
  await expect(menu).toHaveCSS("border-radius", "6px");
  await expect(
    page.getByRole("navigation", { name: en.Showcase.navigation }),
  ).toBeHidden();
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: en.App.skipToContent });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await skip.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await menu.press("Enter");
  await expect(drawer).toBeVisible();
  const close = drawer.getByRole("button", {
    name: en.Showcase.closeNavigation,
  });
  await expect(close).toHaveCSS("width", "32px");
  await expect(close).toHaveCSS("border-radius", "4px");
  await page.keyboard.press("Escape");
  await expect(drawer).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.click();
  await drawer.getByRole("link", { name: forms.title }).click();
  await expect(page).toHaveURL("/showcase/forms", { timeout: 15_000 });
  await expect(drawer).toBeHidden();
  await menu.click();
  await expect(drawer.getByRole("link", { name: forms.title })).toHaveAttribute(
    "aria-current",
    "page",
  );
});

test("validates, previews, and resets project settings", async ({ page }) => {
  await page.goto("/showcase/forms");
  const submit = page.getByRole("button", { name: forms.submit });
  const name = page.getByRole("textbox", { name: forms.name });
  const email = page.getByRole("textbox", { name: forms.email });
  const updates = page.getByRole("checkbox", { name: forms.updates });
  await expect(name).toHaveValue("Website refresh");
  await expect(email).toHaveValue("amelia.carter@lumen.example");
  await expect(updates).toBeChecked();

  await name.fill("");
  await email.fill("");
  await page.getByRole("button", { name: forms.clearVisibility }).click();
  await submit.click();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(email).toHaveAttribute("aria-invalid", "true");
  await expect(
    page.getByText(forms.visibilityRequired, { exact: true }),
  ).toBeVisible();

  await name.fill("Website refresh");
  await email.fill("team@example.com");
  await page.getByRole("combobox", { name: forms.visibility }).click();
  await page.getByRole("option", { name: forms.visibilityTeam }).click();
  await updates.check();
  await submit.click();
  const status = page.getByRole("status");
  await expect(status).toContainText(forms.previewUpdated);
  await expect(status).toContainText("Website refresh");
  await page.getByRole("button", { name: forms.reset }).click();
  await expect(name).toHaveValue("Website refresh");
  await expect(email).toHaveValue("amelia.carter@lumen.example");
  await expect(updates).toBeChecked();
  await expect(status).toBeHidden();
});

test("updates dashboard metrics and activity with the period", async ({
  page,
}) => {
  await page.goto("/showcase/dashboard");
  await expect(page.getByText("$12,480", { exact: true })).toBeVisible();
  await page.getByText(dashboard.thirtyDays, { exact: true }).click();
  await expect(page.getByText("$48,320", { exact: true })).toBeVisible();
  await expect(page.getByText("67 orders", { exact: true })).toBeVisible();
});

test("paginates and filters projects, then recovers from an empty list", async ({
  page,
}) => {
  await page.goto("/showcase/list");
  await page.getByRole("button", { name: list.next, exact: true }).click();
  await expect(
    page.getByRole("cell", { name: "Support center" }),
  ).toBeVisible();
  const search = page.getByRole("textbox", { name: list.search });
  await search.fill("Amelia");
  await expect(
    page.getByRole("cell", { name: "Website refresh" }),
  ).toBeVisible();
  await search.clear();
  await page
    .getByRole("combobox", { name: list.status })
    .selectOption("planned");
  await expect(
    page.getByRole("cell", { name: "Mobile onboarding" }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Website refresh" }),
  ).toBeHidden();
  await search.fill("zzz");
  await expect(page.getByRole("status")).toHaveText(list.noResults);
  await page.getByRole("button", { name: list.clearFilters }).click();
  await expect(search).toBeFocused();
  await expect(
    page.getByRole("cell", { name: "Website refresh" }),
  ).toBeVisible();
});

test("sends a suggested prompt and custom message, then starts a new chat", async ({
  page,
}) => {
  await page.goto("/showcase/conversation");
  await expect(page.getByText(conversation.scripted)).toBeVisible();
  const composer = page.getByRole("textbox", { name: conversation.message });
  const send = page.getByRole("button", { name: conversation.send });
  const transcript = page.getByRole("log", { name: conversation.transcript });
  await expect(send).toBeDisabled();
  await page
    .getByRole("button", { name: conversation.prompts.summary })
    .click();
  await expect(composer).toBeFocused();
  await composer.press("Tab");
  await expect(send).toBeFocused();
  await send.press("Enter");
  await expect(transcript).toContainText(conversation.replies.summary);
  await composer.fill("What happens next?");
  await composer.press("Shift+Enter");
  await expect(composer).toHaveValue("What happens next?\n");
  await composer.press("Enter");
  await expect(transcript).toContainText(conversation.replies.fallback);
  await page.getByRole("button", { name: conversation.reset }).click();
  await expect(composer).toBeFocused();
  await expect(transcript).not.toContainText("What happens next?");
  await expect(transcript).toContainText(conversation.intro);
});

test("showcase stays within a narrow viewport in Vietnamese", async ({
  page,
  context,
  baseURL,
}) => {
  await context.addCookies([{ name: "DX_LOCALE", value: "vi", url: baseURL }]);
  await page.setViewportSize({ width: 320, height: 720 });
  const pages = [
    ["/", vi.Showcase.title],
    ["/showcase/forms", vi.Showcase.forms.title],
    ["/showcase/dashboard", vi.Showcase.dashboard.title],
    ["/showcase/list", vi.Showcase.list.title],
    ["/showcase/conversation", vi.Showcase.conversation.title],
  ];
  for (const [path, title] of pages) {
    await page.goto(path);
    await expect(
      page.getByRole("heading", { level: 1, name: title }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(320);
  }
});
