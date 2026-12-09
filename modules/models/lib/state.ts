export const modelTasks = [
  "chat",
  "reasoning",
  "embeddings",
  "vision",
  "speech",
] as const;

export type ModelTask = (typeof modelTasks)[number];

export type ModelRecord = {
  id: string;
  name: string;
  provider: string;
  tasks: readonly ModelTask[];
  versions: readonly string[];
  /** Tokens. */
  contextWindow: number;
  /** Tokens; 0 when the model has no generated output (embeddings). */
  maxOutput: number;
  /** What `inputPrice` is billed per. */
  priceUnit: "tokens" | "audioHours";
  /** USD per 1M input tokens, or per audio hour. */
  inputPrice: number;
  /** USD per 1M output tokens; 0 when not billed. */
  outputPrice: number;
  regions: readonly string[];
  /** ISO date. */
  released: string;
  /** One-paragraph summary shown on the model page. */
  description: string;
  /** Demo benchmark index, 0–100; null when not comparable (speech, embeddings). */
  quality: number | null;
  /** Median output tokens per second; null when not applicable. */
  tokensPerSecond: number | null;
};

export const modelSorts = ["newest", "price", "context"] as const;
export type ModelSort = (typeof modelSorts)[number];

export const MAX_COMPARE = 3;

export type ModelFilters = {
  q: string;
  task: string;
  provider: string;
  sort?: string;
};

/** `task` and `provider` are exact values or "all"; `q` matches name, provider or id. */
export function filterModels(
  models: readonly ModelRecord[],
  { q, task, provider, sort = "newest" }: ModelFilters,
): ModelRecord[] {
  const query = q.trim().toLocaleLowerCase();
  const matches = models.filter(
    (model) =>
      (task === "all" || model.tasks.includes(task as ModelTask)) &&
      (provider === "all" || model.provider === provider) &&
      [model.id, model.name, model.provider].some((value) =>
        value.toLocaleLowerCase().includes(query),
      ),
  );
  return sortModels(matches, sort);
}

/** Unknown sorts fall back to "newest". Ties keep catalog order. */
export function sortModels(
  models: readonly ModelRecord[],
  sort: string,
): ModelRecord[] {
  const sorted = [...models];
  if (sort === "price") {
    sorted.sort((a, b) => a.inputPrice - b.inputPrice);
  } else if (sort === "context") {
    sorted.sort((a, b) => b.contextWindow - a.contextWindow);
  } else {
    sorted.sort((a, b) => b.released.localeCompare(a.released));
  }
  return sorted;
}

export function modelProviders(models: readonly ModelRecord[]): string[] {
  return [...new Set(models.map((model) => model.provider))].sort();
}

export function findModel(
  models: readonly ModelRecord[],
  id: string,
): ModelRecord | undefined {
  return models.find((model) => model.id === id);
}
