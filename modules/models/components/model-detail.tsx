"use client";

import {
  Anchor,
  Breadcrumbs,
  Button,
  Card,
  DataList,
  Grid,
  Group,
  Progress,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { IconMessageChatbot, IconRocket } from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import { findModel } from "../lib/state";
import {
  ModelPrice,
  ModelTaskBadges,
  useTokenCount,
  useUsd,
} from "./model-format";

export function ModelDetail({ modelId }: { modelId: string }) {
  const t = useTranslations("Models");
  const format = useFormatter();
  const tokens = useTokenCount();
  const usd = useUsd();
  const { models, deployments } = usePortal();
  const model = findModel(models, modelId);

  if (!model) {
    return null;
  }

  const modelDeployments = deployments.filter(
    (deployment) => deployment.modelId === model.id,
  );
  const runnable = modelDeployments.find(
    (deployment) => deployment.status === "succeeded",
  );
  const chatCapable =
    model.tasks.includes("chat") || model.tasks.includes("reasoning");

  return (
    <Stack gap="md">
      <PageHeader
        breadcrumbs={
          <Breadcrumbs>
            <Anchor component={Link} href="/models" size="sm">
              {t("title")}
            </Anchor>
            <Text size="sm">{model.name}</Text>
          </Breadcrumbs>
        }
        title={model.name}
        meta={<ModelTaskBadges tasks={model.tasks} />}
        actions={
          <>
            {chatCapable && runnable && (
              <Button
                component={Link}
                href={`/playground?deployment=${runnable.id}`}
                leftSection={<IconMessageChatbot size={14} aria-hidden />}
              >
                {t("openPlayground")}
              </Button>
            )}
            <Button
              component={Link}
              href={`/deployments?deploy=${model.id}`}
              variant="filled"
              leftSection={<IconRocket size={14} aria-hidden />}
            >
              {t("deploy")}
            </Button>
          </>
        }
      />

      <Text size="sm" maw={760}>
        {model.description}
      </Text>

      <Grid gap="md">
        <Grid.Col span={{ base: 12, md: 5 }}>
          <Card padding="md">
            <Title order={2} mb="sm">
              {t("details")}
            </Title>
            <DataList labelWidth={140}>
              <DataList.Item>
                <DataList.ItemLabel>{t("provider")}</DataList.ItemLabel>
                <DataList.ItemValue>{model.provider}</DataList.ItemValue>
              </DataList.Item>
              <DataList.Item>
                <DataList.ItemLabel>{t("modelId")}</DataList.ItemLabel>
                <DataList.ItemValue ff="monospace">
                  {model.id}
                </DataList.ItemValue>
              </DataList.Item>
              <DataList.Item>
                <DataList.ItemLabel>{t("versions")}</DataList.ItemLabel>
                <DataList.ItemValue>
                  {model.versions.join(", ")}
                </DataList.ItemValue>
              </DataList.Item>
              {model.contextWindow > 0 && (
                <DataList.Item>
                  <DataList.ItemLabel>{t("context")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {t("tokens", { value: tokens(model.contextWindow) })}
                  </DataList.ItemValue>
                </DataList.Item>
              )}
              {model.maxOutput > 0 && (
                <DataList.Item>
                  <DataList.ItemLabel>{t("maxOutput")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {t("tokens", { value: tokens(model.maxOutput) })}
                  </DataList.ItemValue>
                </DataList.Item>
              )}
              <DataList.Item>
                <DataList.ItemLabel>{t("inputPrice")}</DataList.ItemLabel>
                <DataList.ItemValue>
                  <ModelPrice model={model} />
                </DataList.ItemValue>
              </DataList.Item>
              {model.outputPrice > 0 && (
                <DataList.Item>
                  <DataList.ItemLabel>{t("outputPrice")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {t("perMillion", { price: usd(model.outputPrice) })}
                  </DataList.ItemValue>
                </DataList.Item>
              )}
              <DataList.Item>
                <DataList.ItemLabel>{t("regions")}</DataList.ItemLabel>
                <DataList.ItemValue>
                  {model.regions.join(", ")}
                </DataList.ItemValue>
              </DataList.Item>
              <DataList.Item>
                <DataList.ItemLabel>{t("released")}</DataList.ItemLabel>
                <DataList.ItemValue>
                  {format.dateTime(new Date(`${model.released}T00:00:00Z`), {
                    dateStyle: "medium",
                  })}
                </DataList.ItemValue>
              </DataList.Item>
            </DataList>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 7 }}>
          <Stack gap="md">
            {model.quality !== null && model.tokensPerSecond !== null && (
              <Card padding="md">
                <Title order={2} mb="sm">
                  {t("benchmarks")}
                </Title>
                <Stack gap="sm">
                  {[
                    {
                      label: t("quality"),
                      value: model.quality,
                      text: String(model.quality),
                    },
                    {
                      label: t("speed"),
                      value: Math.min(100, (model.tokensPerSecond / 250) * 100),
                      text: t("tokensPerSecond", {
                        value: model.tokensPerSecond,
                      }),
                    },
                  ].map((row) => (
                    <div key={row.label}>
                      <Group justify="space-between" mb={4}>
                        <Text size="sm">{row.label}</Text>
                        <Text size="sm" fw={600}>
                          {row.text}
                        </Text>
                      </Group>
                      <Progress
                        value={row.value}
                        size={6}
                        aria-label={row.label}
                      />
                    </div>
                  ))}
                </Stack>
              </Card>
            )}
            <Card padding="md">
              <Group justify="space-between" mb="sm">
                <Title order={2}>{t("yourDeployments")}</Title>
              </Group>
              {modelDeployments.length === 0 ? (
                <Text size="sm" c="dimmed">
                  {t("noDeployments")}
                </Text>
              ) : (
                <Table.ScrollContainer minWidth={420} type="native">
                  <Table>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th scope="col">{t("deployment")}</Table.Th>
                        <Table.Th scope="col">{t("version")}</Table.Th>
                        <Table.Th scope="col">{t("region")}</Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {modelDeployments.map((deployment) => (
                        <Table.Tr key={deployment.id}>
                          <Table.Td>
                            <Anchor
                              component={Link}
                              href={`/deployments/${deployment.id}`}
                              size="sm"
                            >
                              {deployment.name}
                            </Anchor>
                          </Table.Td>
                          <Table.Td>{deployment.modelVersion}</Table.Td>
                          <Table.Td>{deployment.region}</Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
              )}
            </Card>
          </Stack>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
