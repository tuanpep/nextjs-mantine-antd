import {
  type Evaluation,
  type EvaluationMetric,
  type EvaluationStatus,
  simulateScores,
} from "./state";

type Seed = {
  name: string;
  deployment: [id: string, name: string];
  dataset: [name: string, rows: number];
  metrics: EvaluationMetric[];
  status: EvaluationStatus;
  createdAt: string;
  createdBy: string;
};

const quality: EvaluationMetric[] = ["groundedness", "relevance", "coherence"];
const full: EvaluationMetric[] = [
  "groundedness",
  "relevance",
  "coherence",
  "fluency",
  "safety",
];
const chat: [string, string] = ["dep-support-chat", "support-chat"];
const triage: [string, string] = ["dep-ticket-triage", "ticket-triage"];

const seeds: Seed[] = [
  {
    name: "support-chat-weekly",
    deployment: chat,
    dataset: ["support-tickets.jsonl", 200],
    metrics: full,
    status: "running",
    createdAt: "2026-12-09T08:40:00Z",
    createdBy: "Linh Tran",
  },
  {
    name: "triage-golden-set",
    deployment: triage,
    dataset: ["faq-golden-set.jsonl", 50],
    metrics: quality,
    status: "completed",
    createdAt: "2026-12-08T15:12:00Z",
    createdBy: "Minh Nguyen",
  },
  {
    name: "support-chat-safety",
    deployment: chat,
    dataset: ["escalation-cases.jsonl", 120],
    metrics: ["safety", "groundedness"],
    status: "completed",
    createdAt: "2026-12-07T10:03:00Z",
    createdBy: "An Pham",
  },
  {
    name: "prompt-v7-regression",
    deployment: chat,
    dataset: ["support-tickets.jsonl", 200],
    metrics: full,
    status: "completed",
    createdAt: "2026-12-05T09:30:00Z",
    createdBy: "Linh Tran",
  },
  {
    name: "triage-labels-nov",
    deployment: triage,
    dataset: ["triage-labels.csv", 340],
    metrics: ["relevance"],
    status: "failed",
    createdAt: "2026-12-03T17:45:00Z",
    createdBy: "Minh Nguyen",
  },
  {
    name: "prompt-v6-regression",
    deployment: chat,
    dataset: ["support-tickets.jsonl", 200],
    metrics: full,
    status: "completed",
    createdAt: "2026-11-28T09:30:00Z",
    createdBy: "Linh Tran",
  },
  {
    name: "tone-check",
    deployment: chat,
    dataset: ["faq-golden-set.jsonl", 50],
    metrics: ["fluency", "coherence"],
    status: "completed",
    createdAt: "2026-11-25T13:20:00Z",
    createdBy: "An Pham",
  },
  {
    name: "triage-golden-set-v2",
    deployment: triage,
    dataset: ["faq-golden-set.jsonl", 50],
    metrics: quality,
    status: "completed",
    createdAt: "2026-11-21T11:00:00Z",
    createdBy: "Minh Nguyen",
  },
  {
    name: "prompt-v5-regression",
    deployment: chat,
    dataset: ["support-tickets.jsonl", 200],
    metrics: full,
    status: "completed",
    createdAt: "2026-11-14T09:30:00Z",
    createdBy: "Linh Tran",
  },
  {
    name: "grounding-kb-refresh",
    deployment: chat,
    dataset: ["escalation-cases.jsonl", 120],
    metrics: ["groundedness"],
    status: "completed",
    createdAt: "2026-11-10T16:10:00Z",
    createdBy: "An Pham",
  },
  {
    name: "baseline-oct",
    deployment: chat,
    dataset: ["support-tickets.jsonl", 200],
    metrics: full,
    status: "completed",
    createdAt: "2026-10-30T08:00:00Z",
    createdBy: "Linh Tran",
  },
  {
    name: "triage-baseline",
    deployment: triage,
    dataset: ["faq-golden-set.jsonl", 50],
    metrics: quality,
    status: "completed",
    createdAt: "2026-10-12T08:00:00Z",
    createdBy: "Minh Nguyen",
  },
];

export const evaluationFixtures: readonly Evaluation[] = seeds.map((seed) => {
  const id = `eval-${seed.name}`;
  return {
    id,
    name: seed.name,
    deploymentId: seed.deployment[0],
    deploymentName: seed.deployment[1],
    datasetName: seed.dataset[0],
    rows: seed.dataset[1],
    metrics: seed.metrics,
    status: seed.status,
    scores: seed.status === "completed" ? simulateScores(id, seed.metrics) : {},
    createdAt: seed.createdAt,
    createdBy: seed.createdBy,
  };
});
