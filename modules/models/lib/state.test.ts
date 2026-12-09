import { describe, expect, it } from "vitest";

import { modelFixtures } from "./fixtures";
import { filterModels, findModel, modelProviders } from "./state";

const all = { q: "", task: "all", provider: "all" };

describe("filterModels", () => {
  it("returns every model without filters", () => {
    expect(filterModels(modelFixtures, all)).toHaveLength(modelFixtures.length);
  });

  it("matches name, provider or id case-insensitively", () => {
    expect(
      filterModels(modelFixtures, { ...all, q: "  ATLAS " }).map((m) => m.id),
    ).toEqual(["atlas-70b", "atlas-8b"]);
    expect(filterModels(modelFixtures, { ...all, q: "meridian" })).toHaveLength(
      3,
    );
  });

  it("combines task and provider", () => {
    expect(
      filterModels(modelFixtures, {
        ...all,
        task: "vision",
        provider: "Meridian AI",
      }).map((m) => m.id),
    ).toEqual(["cirrus-flash"]);
  });
});

it("lists unique providers alphabetically", () => {
  expect(modelProviders(modelFixtures)).toEqual([
    "Aster Labs",
    "Meridian AI",
    "Open Weights Collective",
  ]);
});

it("finds a model by id", () => {
  expect(findModel(modelFixtures, "nimbus-4")?.name).toBe("Nimbus 4");
  expect(findModel(modelFixtures, "missing")).toBeUndefined();
});
