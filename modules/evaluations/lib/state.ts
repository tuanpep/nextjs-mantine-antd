import { z } from "zod/v4";

export const evaluationMetrics = [
  "groundedness",
  "relevance",
  "coherence",
  "fluency",
  "safety",
] as const;

export const evaluationStatuses = [
  "queued",
  "running",
  "completed",
  "failed",
] as const;

export type EvaluationMetric = (typeof evaluationMetrics)[number];
export type EvaluationStatus = (typeof evaluationStatuses)[number];

/** Scores are 1–5; a row passes a metric at `PASS_SCORE` or above. */
export const PASS_SCORE = 3;
export const MAX_SCORE = 5;

export type DatasetSource = "sample" | "upload";

export type SampleDataset = { id: string; name: string; rows: number };

export const sampleDatasets: readonly SampleDataset[] = [
  { id: "support-tickets", name: "support-tickets.jsonl", rows: 200 },
  { id: "faq-golden", name: "faq-golden-set.jsonl", rows: 50 },
  { id: "escalations", name: "escalation-cases.jsonl", rows: 120 },
];

/** Upload limit for evaluation datasets. */
export const MAX_DATASET_BYTES = 5 * 1024 * 1024;

export type Evaluation = {
  id: string;
  name: string;
  deploymentId: string;
  /** Snapshot at creation, so runs survive deployment deletion. */
  deploymentName: string;
  datasetName: string;
  rows: number;
  metrics: readonly EvaluationMetric[];
  status: EvaluationStatus;
  /** Average 1–5 score per selected metric; set once completed. */
  scores: Partial<Record<EvaluationMetric, number>>;
  /** ISO timestamp. */
  createdAt: string;
  createdBy: string;
};

export const evaluationSchema = z.object({
  name: z.string().trim().min(3, "name").max(80, "name"),
  deploymentId: z.string().min(1, "target"),
  datasetName: z.string().min(1, "dataset"),
  rows: z.number().int().min(1, "dataset"),
  metrics: z.array(z.enum(evaluationMetrics)).min(1, "metrics"),
});

export type EvaluationInput = z.infer<typeof evaluationSchema>;

function seededRandom(seed: string) {
  let state = 0;
  for (const char of seed) {
    state = (state * 31 + char.charCodeAt(0)) >>> 0;
  }
  return () => {
    state = (state * 1_664_525 + 1_013_904_223) >>> 0;
    return state / 2 ** 32;
  };
}

/** Deterministic average scores between 3.0 and 4.9 for the given run. */
export function simulateScores(
  id: string,
  metrics: readonly EvaluationMetric[],
): Partial<Record<EvaluationMetric, number>> {
  const random = seededRandom(id);
  return Object.fromEntries(
    metrics.map((metric) => [
      metric,
      Math.round((3 + random() * 1.9) * 10) / 10,
    ]),
  );
}

export function createEvaluation(
  input: EvaluationInput,
  {
    id,
    deploymentName,
    now,
    createdBy,
  }: { id: string; deploymentName: string; now: Date; createdBy: string },
): Evaluation {
  return {
    ...input,
    name: input.name.trim(),
    id,
    deploymentName,
    status: "queued",
    scores: {},
    createdAt: now.toISOString(),
    createdBy,
  };
}

/** Average of the run's metric scores, or null before it completes. */
export function overallScore(evaluation: Evaluation): number | null {
  const values = Object.values(evaluation.scores);
  if (values.length === 0) return null;
  return (
    Math.round(
      (values.reduce((sum, value) => sum + value, 0) / values.length) * 10,
    ) / 10
  );
}

export function defaultEvaluationName(deploymentName: string, now: Date) {
  return `${deploymentName}-${now.toISOString().slice(0, 10)}`;
}

/** Counts non-empty lines; JSONL and CSV datasets hold one row per line. */
export function countDatasetRows(text: string, fileName: string): number {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  return fileName.toLowerCase().endsWith(".csv")
    ? Math.max(0, lines.length - 1)
    : lines.length;
}

export type EvaluationRow = {
  index: number;
  query: string;
  response: string;
  scores: Partial<Record<EvaluationMetric, number>>;
};

const sampleQueries = [
  "How do I reset my password if I no longer have access to my email?",
  "Can I change the billing date on my subscription?",
  "The mobile app crashes when I upload a photo. What should I do?",
  "Do you offer a discount for non-profit organizations?",
  "How long does a refund take to appear on my card?",
  "Why was my account locked after three login attempts?",
  "Can I export my data before I close my account?",
  "Is two-factor authentication available for team accounts?",
];

const sampleResponses = [
  "You can reset it from the sign-in page by choosing “Forgot password” and verifying your identity with your phone number. If you no longer have that number, contact support with your account ID and we will verify you manually within one business day.",
  "Yes. Go to Billing → Subscription → Change billing date. The new date applies from the next cycle and we prorate the difference automatically.",
  "Update the app to the latest version and make sure it has photo permissions. If it still crashes, send us the crash report from Settings → Help → Report a problem so engineering can investigate.",
  "We offer 30% off annual plans for registered non-profits. Apply through the help center form with your registration document.",
  "Refunds are issued immediately on our side; your bank usually shows them within 5–10 business days depending on the card issuer.",
  "Accounts lock after repeated failed attempts to protect you. The lock lifts automatically after 15 minutes, or you can reset your password to unlock it right away.",
  "Yes. Settings → Privacy → Export data creates a download link that stays valid for 7 days.",
  "Yes. Team owners can require two-factor authentication for every member under Team settings → Security.",
];

/** Deterministic per-row results for a completed run. */
export function evaluationRows(evaluation: Evaluation): EvaluationRow[] {
  const random = seededRandom(`${evaluation.id}-rows`);
  const count = Math.min(evaluation.rows, 24);
  return Array.from({ length: count }, (_, index) => ({
    index: index + 1,
    query: sampleQueries[index % sampleQueries.length] ?? "",
    response: sampleResponses[index % sampleResponses.length] ?? "",
    scores: Object.fromEntries(
      evaluation.metrics.map((metric) => {
        const average = evaluation.scores[metric] ?? 4;
        const score = Math.round(
          Math.min(MAX_SCORE, Math.max(1, average + (random() - 0.5) * 3)),
        );
        return [metric, score];
      }),
    ),
  }));
}

/** Share of rows passing every selected metric, 0–1. */
export function passRate(rows: readonly EvaluationRow[]): number {
  if (rows.length === 0) return 0;
  const passed = rows.filter((row) =>
    Object.values(row.scores).every((score) => score >= PASS_SCORE),
  ).length;
  return passed / rows.length;
}

export function filterEvaluations(
  evaluations: readonly Evaluation[],
  { q, status }: { q: string; status: string },
): Evaluation[] {
  const query = q.trim().toLocaleLowerCase();
  return evaluations.filter(
    (evaluation) =>
      (status === "all" || evaluation.status === status) &&
      [evaluation.name, evaluation.deploymentName, evaluation.datasetName].some(
        (value) => value.toLocaleLowerCase().includes(query),
      ),
  );
}

export function paginate<T>(items: readonly T[], page: number, size: number) {
  const totalPages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(Math.max(1, page), totalPages);
  return {
    items: items.slice((current - 1) * size, current * size),
    page: current,
    totalPages,
  };
}

export const evaluationStatusColors: Record<EvaluationStatus, string> = {
  queued: "gray",
  running: "blue",
  completed: "green",
  failed: "red",
};

/** Score colour: green at 4+, orange at the pass mark, red below it. */
export function scoreColor(score: number): string {
  if (score >= 4) return "green";
  if (score >= PASS_SCORE) return "orange";
  return "red";
}
