"use client";

import { useTranslations } from "next-intl";

import { usePortal } from "@/modules/portal/use-portal";
import { ConfirmDialog } from "@/modules/ui/components/confirm-dialog";

import type { Deployment } from "../lib/state";

/** Confirms deleting one or more deployments. */
export function DeleteDeploymentDialog({
  deployments,
  onClose,
  onDeleted,
}: {
  deployments: readonly Deployment[];
  onClose: () => void;
  onDeleted?: () => void;
}) {
  const t = useTranslations("Deployments.deleteDialog");
  const { removeDeployments } = usePortal();
  const [first] = deployments;

  return (
    <ConfirmDialog
      opened={deployments.length > 0}
      title={t("title", { count: deployments.length })}
      confirmLabel={t("confirm")}
      cancelLabel={t("cancel")}
      onClose={onClose}
      onConfirm={() => {
        onDeleted?.();
        removeDeployments(deployments.map((deployment) => deployment.id));
      }}
    >
      {deployments.length === 1
        ? t.rich("body", {
            name: first?.name ?? "",
            strong: (chunks) => <strong>{chunks}</strong>,
          })
        : t("bodyMany", { count: deployments.length })}
    </ConfirmDialog>
  );
}
