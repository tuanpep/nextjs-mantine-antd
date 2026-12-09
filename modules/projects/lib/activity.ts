import type { Deployment } from "@/modules/deployments/lib/state";
import type { Evaluation } from "@/modules/evaluations/lib/state";

export type ActivityItem = {
  id: string;
  kind: "deployment" | "evaluation";
  /** Record name shown in the entry. */
  name: string;
  href: string;
  actor: string;
  /** ISO timestamp. */
  at: string;
  status: string;
};

/** Newest deployment and evaluation events first. */
export function recentActivity(
  deployments: readonly Deployment[],
  evaluations: readonly Evaluation[],
  limit = 6,
): ActivityItem[] {
  const items: ActivityItem[] = [
    ...deployments.map((deployment) => ({
      id: deployment.id,
      kind: "deployment" as const,
      name: deployment.name,
      href: `/deployments/${deployment.id}`,
      actor: deployment.createdBy,
      at: deployment.createdAt,
      status: deployment.status,
    })),
    ...evaluations.map((evaluation) => ({
      id: evaluation.id,
      kind: "evaluation" as const,
      name: evaluation.name,
      href: `/evaluations/${evaluation.id}`,
      actor: evaluation.createdBy,
      at: evaluation.createdAt,
      status: evaluation.status,
    })),
  ];
  return items.sort((a, b) => b.at.localeCompare(a.at)).slice(0, limit);
}
