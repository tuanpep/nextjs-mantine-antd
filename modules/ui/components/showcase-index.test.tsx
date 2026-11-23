import { cleanup, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, expect, test } from "vitest";

import messages from "@/messages/en.json";
import vi from "@/messages/vi.json";
import { render } from "@/test-utils/render";

import { ShowcaseIndex } from "./showcase-layout";

afterEach(cleanup);

test("renders the showcase index and example links in English", () => {
  render(
    <NextIntlClientProvider locale="en" messages={messages}>
      <ShowcaseIndex />
    </NextIntlClientProvider>,
  );
  expect(
    screen.getByRole("heading", { level: 1, name: messages.Showcase.title }),
  ).toBeInTheDocument();
  expect(
    screen.getByRole("link", { name: "Open Project settings" }),
  ).toHaveAttribute("href", "/showcase/forms");
});

test("renders Vietnamese copy", () => {
  render(
    <NextIntlClientProvider locale="vi" messages={vi}>
      <ShowcaseIndex />
    </NextIntlClientProvider>,
  );
  expect(
    screen.getByRole("heading", { level: 1, name: vi.Showcase.title }),
  ).toBeInTheDocument();
});
