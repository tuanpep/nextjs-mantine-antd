import { expect, test } from "vitest";

import {
  ordersInPeriod,
  projectSettings,
  projects,
  salesPeriods,
  salesSummary,
} from "./showcase-data";

test("project settings are the first queue record", () => {
  expect(projectSettings.id).toBe(projects[0]?.id);
  expect(projectSettings.name).toBe("Website refresh");
  expect(projectSettings.owner).toBe("Amelia Carter");
});

test("sales rollups match the analytics snapshot", () => {
  const week = salesSummary(salesPeriods["7"]);
  const month = salesSummary(salesPeriods["30"]);
  expect(week.revenue).toBe(12_480);
  expect(week.orders).toBe(148);
  expect(week.activity).toEqual([12, 18, 15, 24, 21, 32, 26]);
  expect(month.revenue).toBe(48_320);
  expect(month.orders).toBe(572);
  expect(month.activity[0]).toBe(67);
  expect(
    Object.values(salesPeriods["7"].traffic).reduce(
      (sum, share) => sum + share,
      0,
    ),
  ).toBe(100);
  expect(
    Object.values(salesPeriods["30"].traffic).reduce(
      (sum, share) => sum + share,
      0,
    ),
  ).toBe(100);
});

test("recent orders stay inside the selected window", () => {
  const week = ordersInPeriod(7);
  const month = ordersInPeriod(30);
  expect(week.map((order) => order.id)).toEqual([
    "10482",
    "10481",
    "10476",
    "10455",
  ]);
  expect(month.map((order) => order.id)).toContain("10388");
  expect(month.length).toBeGreaterThan(week.length);
});
