"use client";

import { Badge, Loader } from "@mantine/core";
import { useTranslations } from "next-intl";

import { type EvaluationStatus, evaluationStatusColors } from "../lib/state";

export function EvaluationStatusBadge({
  status,
}: {
  status: EvaluationStatus;
}) {
  const t = useTranslations("Evaluations.statuses");
  const busy = status === "queued" || status === "running";
  return (
    <Badge
      color={evaluationStatusColors[status]}
      variant="light"
      leftSection={
        busy ? (
          <Loader size={8} color={evaluationStatusColors[status]} aria-hidden />
        ) : undefined
      }
    >
      {t(status)}
    </Badge>
  );
}
