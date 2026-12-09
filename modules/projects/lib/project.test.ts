import { expect, it } from "vitest";

import { deploymentFixtures } from "@/modules/deployments/lib/fixtures";
import { evaluationFixtures } from "@/modules/evaluations/lib/fixtures";

import { recentActivity } from "./activity";
import {
  connectionSchema,
  createConnection,
  memberFixtures,
  partitionInvites,
} from "./project";

it("splits invites into new addresses and rejected ones", () => {
  const { valid, invalid } = partitionInvites(
    [
      "New@Example.com",
      "new@example.com",
      "not-an-email",
      "linh.tran@example.com",
      " ",
    ],
    memberFixtures,
  );
  expect(valid).toEqual(["new@example.com"]);
  expect(invalid).toEqual(["not-an-email", "linh.tran@example.com"]);
});

it("keeps only the key's last four characters", () => {
  const input = connectionSchema.parse({
    name: "docs-index",
    type: "search",
    endpoint: "https://docs.example.com",
    key: "secret-key-1234",
  });
  const connection = createConnection(input);
  expect(connection.keyHint).toBe("1234");
  expect(JSON.stringify(connection)).not.toContain("secret");
});

it("rejects plain http endpoints", () => {
  const result = connectionSchema.safeParse({
    name: "docs-index",
    type: "search",
    endpoint: "http://docs.example.com",
    key: "12345678",
  });
  expect(result.error?.issues.map((issue) => issue.message)).toEqual([
    "endpoint",
  ]);
});

it("lists the newest activity first", () => {
  const items = recentActivity(deploymentFixtures, evaluationFixtures, 4);
  expect(items).toHaveLength(4);
  const times = items.map((item) => item.at);
  expect([...times].sort().reverse()).toEqual(times);
});
