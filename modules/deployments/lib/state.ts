import { z } from "zod/v4";

export const deploymentTypes = ["global", "standard", "provisioned"] as const;
export const deploymentStatuses = ["succeeded", "creating", "failed"] as const;
export const contentFilters = ["default", "strict"] as const;
/** When the deployment moves to a newer model version. */
export const versionUpgradePolicies = [
  "onNewDefault",
  "onExpiry",
  "none",
] as const;

export type DeploymentType = (typeof deploymentTypes)[number];
export type DeploymentStatus = (typeof deploymentStatuses)[number];
export type ContentFilter = (typeof contentFilters)[number];
export type VersionUpgradePolicy = (typeof versionUpgradePolicies)[number];

export const deploymentStatusColors: Record<DeploymentStatus, string> = {
  succeeded: "green",
  creating: "blue",
  failed: "red",
};

export type Deployment = {
  id: string;
  name: string;
  modelId: string;
  /** Snapshot of the model name at deploy time. */
  modelName: string;
  modelVersion: string;
  type: DeploymentType;
  status: DeploymentStatus;
  region: string;
  /** Rate limit in thousands of tokens per minute. */
  tpmK: number;
  contentFilter: ContentFilter;
  /** Borrow unused regional capacity above `tpmK` when available. */
  dynamicQuota: boolean;
  versionUpgrade: VersionUpgradePolicy;
  /** ISO timestamp. */
  createdAt: string;
  createdBy: string;
};

export const TPM_MIN = 1;
export const TPM_MAX = 1000;

/** Lowercase letters, digits and hyphens; starts with a letter. */
export const deploymentNamePattern = /^[a-z][a-z0-9-]{2,63}$/;

export const deploymentSchema = z.object({
  name: z.string().trim().regex(deploymentNamePattern, "name"),
  modelId: z.string().min(1, "model"),
  modelVersion: z.string().min(1, "version"),
  type: z.enum(deploymentTypes),
  region: z.string().min(1, "region"),
  tpmK: z.number().int().min(TPM_MIN, "tpm").max(TPM_MAX, "tpm"),
  contentFilter: z.enum(contentFilters),
});

export type DeploymentInput = z.infer<typeof deploymentSchema>;

export const deploymentSettingsSchema = z.object({
  tpmK: z.number().int().min(TPM_MIN, "tpm").max(TPM_MAX, "tpm"),
  dynamicQuota: z.boolean(),
  versionUpgrade: z.enum(versionUpgradePolicies),
});

export type DeploymentSettings = z.infer<typeof deploymentSettingsSchema>;

export function isNameTaken(
  deployments: readonly Deployment[],
  name: string,
): boolean {
  const normalized = name.trim();
  return deployments.some((deployment) => deployment.name === normalized);
}

export function createDeployment(
  input: DeploymentInput,
  {
    modelName,
    now,
    createdBy,
  }: { modelName: string; now: Date; createdBy: string },
): Deployment {
  return {
    ...input,
    name: input.name.trim(),
    id: `dep-${input.name.trim()}`,
    modelName,
    status: "creating",
    dynamicQuota: false,
    versionUpgrade: "onNewDefault",
    createdAt: now.toISOString(),
    createdBy,
  };
}

/** `status` is a deployment status or "all"; `q` matches deployment or model name. */
export function filterDeployments(
  deployments: readonly Deployment[],
  { q, status }: { q: string; status: string },
): Deployment[] {
  const query = q.trim().toLocaleLowerCase();
  return deployments.filter(
    (deployment) =>
      (status === "all" || deployment.status === status) &&
      [deployment.name, deployment.modelName].some((value) =>
        value.toLocaleLowerCase().includes(query),
      ),
  );
}

/** Demo regional quota, in thousands of tokens per minute. */
export const REGION_QUOTA_K = 1000;

export type RegionQuota = { region: string; usedK: number; quotaK: number };

/** Allocated rate limit per region for deployments that hold quota. */
export function quotaByRegion(
  deployments: readonly Pick<Deployment, "region" | "tpmK" | "status">[],
): RegionQuota[] {
  const used = new Map<string, number>();
  for (const deployment of deployments) {
    if (deployment.status === "failed") continue;
    used.set(
      deployment.region,
      (used.get(deployment.region) ?? 0) + deployment.tpmK,
    );
  }
  return [...used]
    .map(([region, usedK]) => ({ region, usedK, quotaK: REGION_QUOTA_K }))
    .sort((a, b) => b.usedK - a.usedK);
}

export const PROJECT_ENDPOINT = "https://support-copilot.inference.example.com";

export function deploymentEndpoint(deployment: Pick<Deployment, "name">) {
  return `${PROJECT_ENDPOINT}/deployments/${deployment.name}/chat/completions`;
}

export function sampleRequest(deployment: Pick<Deployment, "name">): string {
  return [
    `curl "${deploymentEndpoint(deployment)}?api-version=2026-10-01" \\`,
    '  -H "Content-Type: application/json" \\',
    '  -H "api-key: $API_KEY" \\',
    `  -d '{"messages":[{"role":"user","content":"Hello"}],"max_tokens":256}'`,
  ].join("\n");
}

export type DailyUsage = {
  /** ISO date (UTC). */
  date: string;
  requests: number;
  tokens: number;
  p95LatencyMs: number;
  errors: number;
};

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

/**
 * Deterministic demo usage for the last `days` days, oldest first.
 * Deployments that are not running report no traffic.
 */
export function dailyUsage(
  deployment: Pick<Deployment, "id" | "status" | "tpmK">,
  until: Date,
  days = 7,
): DailyUsage[] {
  const random = seededRandom(deployment.id);
  const scale = deployment.status === "succeeded" ? deployment.tpmK : 0;
  return Array.from({ length: days }, (_, index) => {
    const date = new Date(until);
    date.setUTCDate(date.getUTCDate() - (days - 1 - index));
    const requests = Math.round(scale * (40 + random() * 60));
    return {
      date: date.toISOString().slice(0, 10),
      requests,
      tokens: Math.round(requests * (600 + random() * 900)),
      p95LatencyMs: requests ? Math.round(700 + random() * 1600) : 0,
      errors: Math.round(requests * random() * 0.01),
    };
  });
}

export function sumUsage(usage: readonly DailyUsage[]) {
  return usage.reduce(
    (total, day) => ({
      requests: total.requests + day.requests,
      tokens: total.tokens + day.tokens,
      errors: total.errors + day.errors,
    }),
    { requests: 0, tokens: 0, errors: 0 },
  );
}
