import { expect, it } from "vitest";

import { evaluationFixtures } from "./fixtures";
import {
  countDatasetRows,
  evaluationRows,
  evaluationSchema,
  filterEvaluations,
  overallScore,
  paginate,
  passRate,
  scoreColor,
  simulateScores,
} from "./state";

it("counts JSONL lines and CSV rows without the header", () => {
  expect(countDatasetRows('{"a":1}\n\n{"a":2}\n', "data.jsonl")).toBe(2);
  expect(countDatasetRows("q,a\r\nx,y\r\nz,w", "data.CSV")).toBe(2);
  expect(countDatasetRows("header only", "data.csv")).toBe(0);
});

it("simulates stable scores within range", () => {
  const scores = simulateScores("eval-x", ["relevance", "safety"]);
  expect(simulateScores("eval-x", ["relevance", "safety"])).toEqual(scores);
  for (const value of Object.values(scores)) {
    expect(value).toBeGreaterThanOrEqual(3);
    expect(value).toBeLessThan(5);
  }
});

it("summarizes completed runs and leaves pending ones blank", () => {
  const completed = evaluationFixtures.find(
    (item) => item.status === "completed",
  )!;
  const running = evaluationFixtures.find((item) => item.status === "running")!;
  expect(overallScore(running)).toBeNull();
  expect(overallScore(completed)).toBeGreaterThan(0);

  const rows = evaluationRows(completed);
  expect(rows.length).toBe(Math.min(24, completed.rows));
  expect(passRate(rows)).toBeGreaterThanOrEqual(0);
  expect(passRate(rows)).toBeLessThanOrEqual(1);
  expect(passRate([])).toBe(0);
});

it("filters by status and text, and clamps pages", () => {
  expect(
    filterEvaluations(evaluationFixtures, { q: "", status: "failed" }),
  ).toHaveLength(1);
  expect(
    filterEvaluations(evaluationFixtures, { q: "TRIAGE", status: "all" }).every(
      (item) =>
        item.deploymentName === "ticket-triage" || /triage/i.test(item.name),
    ),
  ).toBe(true);
  const page = paginate([1, 2, 3, 4, 5], 9, 2);
  expect(page).toEqual({ items: [5], page: 3, totalPages: 3 });
});

it("validates the wizard input with field codes", () => {
  const result = evaluationSchema.safeParse({
    name: "ab",
    deploymentId: "",
    datasetName: "",
    rows: 0,
    metrics: [],
  });
  expect(result.success).toBe(false);
  expect(new Set(result.error?.issues.map((issue) => issue.message))).toEqual(
    new Set(["name", "target", "dataset", "metrics"]),
  );
});

it("colours scores by the pass mark", () => {
  expect(scoreColor(4.2)).toBe("green");
  expect(scoreColor(3)).toBe("orange");
  expect(scoreColor(2)).toBe("red");
});
