"use client";

import { Anchor, Drawer, Table, Text } from "@mantine/core";
import { useTranslations } from "next-intl";
import Link from "next/link";
import type { ReactNode } from "react";

import type { ModelRecord } from "../lib/state";
import {
  ModelPrice,
  ModelTaskBadges,
  useTokenCount,
  useUsd,
} from "./model-format";

/** Side-by-side attributes for up to `MAX_COMPARE` models. */
export function ModelCompareDrawer({
  models,
  opened,
  onClose,
}: {
  models: readonly ModelRecord[];
  opened: boolean;
  onClose: () => void;
}) {
  const t = useTranslations("Models");
  const tokens = useTokenCount();
  const usd = useUsd();
  const none = (
    <Text span size="sm" c="dimmed">
      —
    </Text>
  );

  const rows: { label: string; value: (model: ModelRecord) => ReactNode }[] = [
    { label: t("provider"), value: (model) => model.provider },
    {
      label: t("tasksLabel"),
      value: (model) => <ModelTaskBadges tasks={model.tasks} />,
    },
    {
      label: t("quality"),
      value: (model) => (model.quality === null ? none : model.quality),
    },
    {
      label: t("speed"),
      value: (model) =>
        model.tokensPerSecond === null
          ? none
          : t("tokensPerSecond", { value: model.tokensPerSecond }),
    },
    {
      label: t("context"),
      value: (model) =>
        model.contextWindow > 0
          ? t("tokens", { value: tokens(model.contextWindow) })
          : none,
    },
    {
      label: t("maxOutput"),
      value: (model) =>
        model.maxOutput > 0
          ? t("tokens", { value: tokens(model.maxOutput) })
          : none,
    },
    { label: t("inputPrice"), value: (model) => <ModelPrice model={model} /> },
    {
      label: t("outputPrice"),
      value: (model) =>
        model.outputPrice > 0
          ? t("perMillion", { price: usd(model.outputPrice) })
          : none,
    },
    { label: t("regions"), value: (model) => model.regions.length },
  ];

  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size="xl"
      title={t("compareTitle")}
      closeButtonProps={{ "aria-label": t("close") }}
    >
      <Table.ScrollContainer minWidth={560} type="native">
        <Table withColumnBorders>
          <Table.Thead>
            <Table.Tr>
              <Table.Th scope="col" w={150}>
                <Text span size="sm" c="dimmed">
                  {t("attribute")}
                </Text>
              </Table.Th>
              {models.map((model) => (
                <Table.Th key={model.id} scope="col">
                  <Anchor
                    component={Link}
                    href={`/models/${model.id}`}
                    fw={600}
                    size="sm"
                  >
                    {model.name}
                  </Anchor>
                </Table.Th>
              ))}
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {rows.map((row) => (
              <Table.Tr key={row.label}>
                <Table.Th scope="row" fw={400} c="dimmed">
                  {row.label}
                </Table.Th>
                {models.map((model) => (
                  <Table.Td key={model.id}>{row.value(model)}</Table.Td>
                ))}
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Table.ScrollContainer>
    </Drawer>
  );
}
