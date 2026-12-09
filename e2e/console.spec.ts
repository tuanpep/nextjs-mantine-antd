import { expect, type Page, test } from "@playwright/test";

import en from "../messages/en.json";

test.beforeEach(async ({ context, baseURL }) => {
  await context.addCookies([{ name: "DX_LOCALE", value: "en", url: baseURL }]);
});

/** The language selector enables after hydration, so client handlers are attached. */
async function gotoHydrated(page: Page, path: string) {
  await page.goto(path);
  await expect(
    page.getByRole("combobox", { name: en.App.language }),
  ).toBeEnabled();
}

test("filters the model catalog through the URL", async ({ page }) => {
  await gotoHydrated(page, "/models");
  const search = page.getByRole("textbox", { name: en.Models.search });
  await search.fill("atlas");
  await expect(page).toHaveURL(/q=atlas/);
  await expect(page.getByRole("article")).toHaveCount(2);

  await search.fill("no-such-model");
  await expect(page.getByText(en.Models.noResults)).toBeVisible();
  await page.getByRole("button", { name: en.Models.clearFilters }).click();
  await expect(search).toHaveValue("");
  await expect(search).toBeFocused();
});

test("deploys a model from its catalog page", async ({ page }) => {
  await gotoHydrated(page, "/models/cirrus-flash");
  await page.getByRole("link", { name: en.Models.deploy, exact: true }).click();

  const dialog = page.getByRole("dialog", {
    name: en.Deployments.form.title,
  });
  await expect(
    dialog.getByRole("textbox", { name: en.Deployments.form.name }),
  ).toHaveValue("cirrus-flash");
  await dialog
    .getByRole("button", { name: en.Deployments.form.submit })
    .click();

  await expect(page).toHaveURL(/\/deployments\/dep-cirrus-flash$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "cirrus-flash" }),
  ).toBeVisible();
  // Next keeps the previous route mounted but hidden, so match visible text only.
  await expect(
    page.getByText(en.Deployments.statuses.creating).filter({ visible: true }),
  ).toBeVisible();
  await expect(
    page.getByText(en.Deployments.statuses.succeeded).filter({ visible: true }),
  ).toBeVisible({
    timeout: 10_000,
  });
});

test("validates deployment names", async ({ page }) => {
  await gotoHydrated(page, "/deployments");
  await page.getByRole("button", { name: en.Deployments.deployModel }).click();
  const dialog = page.getByRole("dialog", {
    name: en.Deployments.form.title,
  });
  const name = dialog.getByRole("textbox", { name: en.Deployments.form.name });

  await name.fill("Bad Name");
  await dialog
    .getByRole("button", { name: en.Deployments.form.submit })
    .click();
  await expect(dialog.getByText(en.Deployments.form.errors.name)).toBeVisible();
  await expect(
    dialog.getByText(en.Deployments.form.errors.model),
  ).toBeVisible();

  await name.fill("support-chat");
  await dialog
    .getByRole("button", { name: en.Deployments.form.submit })
    .click();
  await expect(
    dialog.getByText(en.Deployments.form.errors.nameTaken),
  ).toBeVisible();
});

test("chats with a deployment in the playground", async ({ page }) => {
  await gotoHydrated(page, "/playground?deployment=dep-ticket-triage");
  await expect(
    page.getByText(en.Playground.simulated, { exact: true }),
  ).toBeVisible();

  const message = page.getByRole("textbox", {
    name: en.Playground.message,
    exact: true,
  });
  await message.fill("How do I reset my password?");
  await message.press("Enter");

  const transcript = page.getByRole("log", { name: en.Playground.transcript });
  await expect(transcript).toContainText("How do I reset my password?");
  await expect(transcript).toContainText("Nimbus 4 mini");

  await page.getByRole("button", { name: en.Playground.clear }).click();
  await expect(transcript).toContainText(en.Playground.emptyChat);
});

test("deletes a deployment after confirmation", async ({ page }) => {
  await gotoHydrated(page, "/deployments/dep-atlas-eval");
  await expect(
    page.getByRole("alert").filter({ hasText: en.Deployments.detail.failed }),
  ).toBeVisible();
  await page.getByRole("button", { name: en.Deployments.delete }).click();
  await page
    .getByRole("dialog", { name: "Delete deployment?" })
    .getByRole("button", { name: en.Deployments.deleteDialog.confirm })
    .click();

  await expect(page).toHaveURL(/\/deployments$/);
  await expect(page.getByRole("link", { name: "atlas-eval" })).toHaveCount(0);
});

test("fits a phone viewport without horizontal scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const path of [
    "/",
    "/models",
    "/deployments",
    "/playground",
    "/evaluations",
    "/settings?tab=members",
  ]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(overflow, path).toBe(false);
  }
});

test("runs an evaluation through the wizard", async ({ page }) => {
  const wizard = en.Evaluations.wizard;
  await gotoHydrated(page, "/evaluations/new");
  await page.getByRole("radio", { name: /ticket-triage/ }).check();
  await page.getByRole("button", { name: wizard.next, exact: true }).click();

  await page.getByRole("radio", { name: /faq-golden-set/ }).check();
  await page.getByRole("button", { name: wizard.next, exact: true }).click();

  await page
    .getByRole("checkbox", {
      name: new RegExp(en.Evaluations.metrics.safety.title),
    })
    .check();
  const name = page.getByRole("textbox", { name: wizard.nameLabel });
  await name.fill("ab");
  await expect(page.getByText(wizard.nameError)).toBeVisible();
  await expect(
    page.getByRole("button", { name: wizard.next, exact: true }),
  ).toBeDisabled();
  await name.fill("triage-faq-check");
  await page.getByRole("button", { name: wizard.next, exact: true }).click();

  await expect(page.getByText("faq-golden-set.jsonl · 50 rows")).toBeVisible();
  await page.getByRole("button", { name: wizard.submit }).click();

  await expect(page).toHaveURL(/\/evaluations\/eval-/);
  await expect(
    page.getByRole("heading", { level: 1, name: "triage-faq-check" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { level: 2, name: en.Evaluations.results }),
  ).toBeVisible({ timeout: 15_000 });
  await page.getByRole("button", { name: "Open row 1" }).click();
  await expect(page.getByRole("dialog", { name: "Row 1" })).toBeVisible();
});

test("saves deployment settings", async ({ page }) => {
  const settings = en.Deployments.settings;
  await gotoHydrated(page, "/deployments/dep-support-chat");
  await page.getByRole("tab", { name: en.Deployments.detail.settings }).click();
  const save = page.getByRole("button", { name: settings.save });
  await expect(save).toBeDisabled();

  await page
    .getByRole("textbox", { name: settings.rateLimitValue })
    .fill("600");
  await page.getByText(settings.policies.none.title).click();
  await save.click();
  await expect(
    page.getByRole("status").filter({ hasText: settings.saved }),
  ).toBeVisible();
  await expect(save).toBeDisabled();
});

test("invites members and rejects invalid addresses", async ({ page }) => {
  const members = en.Settings.members;
  await gotoHydrated(page, "/settings?tab=members");
  await page.getByRole("button", { name: members.invite }).click();
  const dialog = page.getByRole("dialog", { name: members.inviteTitle });
  const emails = dialog.getByRole("combobox", { name: members.emails });
  await emails.pressSequentially("new.person@example.com not-an-email ");
  await dialog.getByRole("button", { name: /^Send/ }).click();
  await expect(
    dialog.getByText(members.invalidEmails.replace("{emails}", "not-an-email")),
  ).toBeVisible();

  await emails.press("Backspace");
  await dialog.getByRole("button", { name: "Send 1 invite" }).click();
  await expect(dialog).toBeHidden();
  const row = page
    .getByRole("row")
    .filter({ hasText: "new.person@example.com" });
  await expect(row.getByText(members.pending)).toBeVisible();
});
