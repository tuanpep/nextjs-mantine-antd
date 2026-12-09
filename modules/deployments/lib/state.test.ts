import { describe, expect, it } from "vitest";

import { DEMO_NOW, deploymentFixtures } from "./fixtures";
import {
  createDeployment,
  dailyUsage,
  deploymentSchema,
  filterDeployments,
  isNameTaken,
  sumUsage,
} from "./state";

const input = {
  name: " triage-v2 ",
  modelId: "nimbus-4-mini",
  modelVersion: "2026-08-01",
  type: "standard",
  region: "East US",
  tpmK: 100,
  contentFilter: "default",
} as const;

describe("deploymentSchema", () => {
  it("accepts a valid deployment", () => {
    expect(deploymentSchema.safeParse(input).success).toBe(true);
  });

  it.each(["Bad Name", "1abc", "ab", "under_score"])(
    "rejects the name %j",
    (name) => {
      const result = deploymentSchema.safeParse({ ...input, name });
      expect(result.error?.issues[0]?.message).toBe("name");
    },
  );

  it("bounds the rate limit", () => {
    expect(deploymentSchema.safeParse({ ...input, tpmK: 0 }).success).toBe(
      false,
    );
    expect(deploymentSchema.safeParse({ ...input, tpmK: 1001 }).success).toBe(
      false,
    );
  });
});

it("creates a provisioning deployment with a trimmed name", () => {
  const deployment = createDeployment(deploymentSchema.parse(input), {
    modelName: "Nimbus 4 mini",
    now: DEMO_NOW,
    createdBy: "You",
  });
  expect(deployment).toMatchObject({
    id: "dep-triage-v2",
    name: "triage-v2",
    status: "creating",
    createdAt: DEMO_NOW.toISOString(),
  });
});

it("detects taken names", () => {
  expect(isNameTaken(deploymentFixtures, " support-chat ")).toBe(true);
  expect(isNameTaken(deploymentFixtures, "support-chat-2")).toBe(false);
});

it("filters by status and by deployment or model name", () => {
  expect(
    filterDeployments(deploymentFixtures, { q: "", status: "failed" }).map(
      (d) => d.name,
    ),
  ).toEqual(["atlas-eval"]);
  expect(
    filterDeployments(deploymentFixtures, { q: "nimbus", status: "all" }),
  ).toHaveLength(2);
});

describe("dailyUsage", () => {
  const [running] = deploymentFixtures;

  it("is deterministic and ends on the given day", () => {
    const usage = dailyUsage(running!, DEMO_NOW);
    expect(usage).toEqual(dailyUsage(running!, DEMO_NOW));
    expect(usage).toHaveLength(7);
    expect(usage.at(-1)?.date).toBe("2026-12-09");
    expect(sumUsage(usage).requests).toBeGreaterThan(0);
  });

  it("reports no traffic for deployments that are not running", () => {
    const usage = dailyUsage({ ...running!, status: "failed" }, DEMO_NOW);
    expect(sumUsage(usage)).toEqual({ requests: 0, tokens: 0, errors: 0 });
  });
});
