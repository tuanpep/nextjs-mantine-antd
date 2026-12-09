import { fireEvent, screen, within } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";

import en from "@/messages/en.json";
import { render } from "@/test-utils/render";

import { DeploymentList } from "./deployment-list";

const push = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

beforeEach(() => push.mockReset());

it("filters rows from the URL", () => {
  render(<DeploymentList />, { searchParams: "?status=failed" });
  const table = screen.getByRole("region", {
    name: en.Deployments.tableLabel,
  });
  expect(within(table).getAllByRole("link")).toHaveLength(1);
  expect(within(table).getByRole("link", { name: "atlas-eval" })).toBeTruthy();
});

it("opens the deploy dialog with a preselected model and creates it", async () => {
  render(<DeploymentList />, { searchParams: "?deploy=atlas-8b" });

  const dialog = await screen.findByRole("dialog", {
    name: en.Deployments.form.title,
  });
  expect(
    within(dialog).getByRole("textbox", { name: en.Deployments.form.name }),
  ).toHaveProperty("value", "atlas-8b");

  fireEvent.click(
    within(dialog).getByRole("button", { name: en.Deployments.form.submit }),
  );
  expect(push).toHaveBeenCalledWith("/deployments/dep-atlas-8b");
});

it("shows an empty state with a next action", () => {
  render(<DeploymentList />, { deployments: [] });
  expect(screen.getByText(en.Deployments.empty)).toBeTruthy();
  expect(
    screen.getByRole("link", { name: en.Deployments.browseModels }),
  ).toBeTruthy();
});

it("deletes selected rows in bulk after confirming", async () => {
  render(<DeploymentList />);
  const table = screen.getByRole("region", {
    name: en.Deployments.tableLabel,
  });
  for (const name of ["support-chat", "atlas-eval"]) {
    fireEvent.click(
      within(table).getByRole("checkbox", {
        name: en.Deployments.selectRow.replace("{name}", name),
      }),
    );
  }
  expect(
    within(table).getByRole("checkbox", { name: en.Deployments.selectAll }),
  ).toHaveProperty("indeterminate", true);

  const bar = await screen.findByRole("group", {
    name: en.Deployments.bulkActions,
  });
  fireEvent.click(
    within(bar).getByRole("button", { name: en.Deployments.delete }),
  );
  const dialog = await screen.findByRole("dialog", {
    name: "Delete 2 deployments?",
  });
  fireEvent.click(
    within(dialog).getByRole("button", {
      name: en.Deployments.deleteDialog.confirm,
    }),
  );
  expect(
    within(table).queryByRole("link", { name: "support-chat" }),
  ).toBeNull();
  expect(within(table).queryByRole("link", { name: "atlas-eval" })).toBeNull();
  expect(within(table).getAllByRole("link")).toHaveLength(3);
});
