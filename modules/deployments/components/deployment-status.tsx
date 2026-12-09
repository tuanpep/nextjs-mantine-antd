"use client";

import { Badge, Loader } from "@mantine/core";
import { useTranslations } from "next-intl";

import { type DeploymentStatus, deploymentStatusColors } from "../lib/state";

export function DeploymentStatusBadge({
  status,
}: {
  status: DeploymentStatus;
}) {
  const t = useTranslations("Deployments.statuses");
  return (
    <Badge
      color={deploymentStatusColors[status]}
      variant="light"
      leftSection={
        status === "creating" ? (
          <Loader size={8} color="blue" aria-hidden />
        ) : undefined
      }
    >
      {t(status)}
    </Badge>
  );
}
