"use client";

import { Badge, Group, Text } from "@mantine/core";
import { useFormatter, useTranslations } from "next-intl";

import type { ModelRecord, ModelTask } from "../lib/state";

const taskColors: Record<ModelTask, string> = {
  chat: "blue",
  reasoning: "grape",
  embeddings: "teal",
  vision: "orange",
  speech: "pink",
};

export function ModelTaskBadges({ tasks }: { tasks: readonly ModelTask[] }) {
  const t = useTranslations("Models.tasks");
  return (
    <Group gap={4}>
      {tasks.map((task) => (
        <Badge key={task} color={taskColors[task]} variant="light" size="sm">
          {t(task)}
        </Badge>
      ))}
    </Group>
  );
}

/** Formats a token count as "128K" / "1M". */
export function useTokenCount() {
  const format = useFormatter();
  return (value: number) =>
    format.number(value, { notation: "compact", maximumFractionDigits: 1 });
}

export function useUsd() {
  const format = useFormatter();
  return (value: number) =>
    format.number(value, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 2,
    });
}

export function ModelPrice({ model }: { model: ModelRecord }) {
  const t = useTranslations("Models");
  const usd = useUsd();
  return (
    <Text size="sm">
      {t(model.priceUnit === "tokens" ? "perMillion" : "perAudioHour", {
        price: usd(model.inputPrice),
      })}
    </Text>
  );
}
