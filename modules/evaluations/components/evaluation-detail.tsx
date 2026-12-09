"use client";

import {
  Anchor,
  Badge,
  Breadcrumbs,
  Button,
  Card,
  DataList,
  Drawer,
  Group,
  Loader,
  Pagination,
  Paper,
  RingProgress,
  SimpleGrid,
  Spoiler,
  Stack,
  Table,
  Text,
  Title,
  UnstyledButton,
} from "@mantine/core";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import { RESULTS_PAGE_SIZE } from "../lib/search-params";
import {
  type EvaluationRow,
  evaluationRows,
  MAX_SCORE,
  overallScore,
  paginate,
  PASS_SCORE,
  passRate,
  scoreColor,
} from "../lib/state";
import { EvaluationStatusBadge } from "./evaluation-status";

export function EvaluationDetail({ evaluationId }: { evaluationId: string }) {
  const t = useTranslations("Evaluations");
  const tMetrics = useTranslations("Evaluations.metrics");
  const format = useFormatter();
  const { evaluations } = usePortal();
  const [page, setPage] = useState(1);
  const [openRow, setOpenRow] = useState<EvaluationRow | null>(null);
  const evaluation = evaluations.find((item) => item.id === evaluationId);

  if (!evaluation) {
    return (
      <Stack align="center" py="xl" gap="sm">
        <Text role="status">{t("notFound")}</Text>
        <Button variant="default" component={Link} href="/evaluations">
          {t("backToList")}
        </Button>
      </Stack>
    );
  }

  const completed = evaluation.status === "completed";
  const rows = completed ? evaluationRows(evaluation) : [];
  const results = paginate(rows, page, RESULTS_PAGE_SIZE);
  const score = overallScore(evaluation);

  return (
    <Stack gap="lg">
      <PageHeader
        breadcrumbs={
          <Breadcrumbs>
            <Anchor component={Link} href="/evaluations" size="sm">
              {t("title")}
            </Anchor>
            <Text size="sm">{evaluation.name}</Text>
          </Breadcrumbs>
        }
        title={evaluation.name}
        meta={<EvaluationStatusBadge status={evaluation.status} />}
        actions={
          <Button component={Link} href="/evaluations/new">
            {t("newEvaluation")}
          </Button>
        }
      />

      <Card padding="md">
        <DataList labelWidth={140}>
          <DataList.Item>
            <DataList.ItemLabel>{t("target")}</DataList.ItemLabel>
            <DataList.ItemValue>
              <Anchor
                component={Link}
                href={`/deployments/${evaluation.deploymentId}`}
                size="sm"
              >
                {evaluation.deploymentName}
              </Anchor>
            </DataList.ItemValue>
          </DataList.Item>
          <DataList.Item>
            <DataList.ItemLabel>{t("dataset")}</DataList.ItemLabel>
            <DataList.ItemValue>
              {evaluation.datasetName} · {t("rows", { count: evaluation.rows })}
            </DataList.ItemValue>
          </DataList.Item>
          <DataList.Item>
            <DataList.ItemLabel>{t("created")}</DataList.ItemLabel>
            <DataList.ItemValue>
              {format.dateTime(new Date(evaluation.createdAt), {
                dateStyle: "medium",
                timeStyle: "short",
              })}{" "}
              · {evaluation.createdBy}
            </DataList.ItemValue>
          </DataList.Item>
        </DataList>
      </Card>

      {evaluation.status === "failed" && (
        <Paper p="md" role="alert" c="red">
          <Text size="sm">{t("failedBody")}</Text>
        </Paper>
      )}

      {(evaluation.status === "queued" || evaluation.status === "running") && (
        <Card padding="xl">
          <Stack align="center" gap="xs" role="status">
            <Loader size="sm" aria-hidden />
            <Text size="sm">{t(`progress.${evaluation.status}`)}</Text>
          </Stack>
        </Card>
      )}

      {completed && (
        <>
          <SimpleGrid cols={{ base: 2, sm: 3, lg: 6 }} spacing="sm">
            <Card padding="sm">
              <Text size="xs" c="dimmed">
                {t("overall")}
              </Text>
              <Text size="xl" fw={600}>
                {score === null ? "—" : t("scoreValue", { score })}
              </Text>
              <Text size="xs" c="dimmed">
                {t("passRate", {
                  rate: format.number(passRate(rows), { style: "percent" }),
                })}
              </Text>
            </Card>
            {evaluation.metrics.map((metric) => {
              const value = evaluation.scores[metric] ?? 0;
              return (
                <Card key={metric} padding="sm">
                  <Stack gap={4} align="center">
                    <RingProgress
                      size={56}
                      thickness={5}
                      roundCaps
                      sections={[
                        {
                          value: (value / MAX_SCORE) * 100,
                          color: scoreColor(value),
                        },
                      ]}
                      label={
                        <Text size="xs" ta="center" fw={600}>
                          {value}
                        </Text>
                      }
                    />
                    <Text size="sm" fw={600} ta="center">
                      {tMetrics(`${metric}.title`)}
                    </Text>
                  </Stack>
                </Card>
              );
            })}
          </SimpleGrid>

          <Card padding={0}>
            <Group justify="space-between" px="md" py="sm">
              <Title order={2}>{t("results")}</Title>
              <Text size="xs" c="dimmed">
                {t("passMark", { score: PASS_SCORE, max: MAX_SCORE })}
              </Text>
            </Group>
            <Table.ScrollContainer minWidth={760} type="native">
              <Table highlightOnHover>
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th scope="col" w={48}>
                      #
                    </Table.Th>
                    <Table.Th scope="col">{t("query")}</Table.Th>
                    {evaluation.metrics.map((metric) => (
                      <Table.Th key={metric} scope="col" ta="center">
                        {tMetrics(`${metric}.title`)}
                      </Table.Th>
                    ))}
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {results.items.map((row) => (
                    <Table.Tr key={row.index}>
                      <Table.Td c="dimmed">{row.index}</Table.Td>
                      <Table.Td maw={360}>
                        <UnstyledButton
                          onClick={() => setOpenRow(row)}
                          aria-label={t("openRow", { index: row.index })}
                        >
                          <Text size="sm" c="blue" truncate maw={360}>
                            {row.query}
                          </Text>
                        </UnstyledButton>
                      </Table.Td>
                      {evaluation.metrics.map((metric) => {
                        const value = row.scores[metric] ?? 0;
                        return (
                          <Table.Td key={metric} ta="center">
                            <Badge
                              variant="light"
                              color={scoreColor(value)}
                              w={32}
                              px={0}
                            >
                              {value}
                            </Badge>
                          </Table.Td>
                        );
                      })}
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
            {results.totalPages > 1 && (
              <Group justify="flex-end" px="md" py="sm">
                <Pagination
                  total={results.totalPages}
                  value={results.page}
                  onChange={setPage}
                  size="sm"
                  getControlProps={(control) => ({
                    "aria-label": t(`pagination.${control}`),
                  })}
                  getItemProps={(value) => ({
                    "aria-label": t("pagination.page", { page: value }),
                  })}
                />
              </Group>
            )}
          </Card>
          {evaluation.rows > rows.length && (
            <Text size="xs" c="dimmed">
              {t("sampleNote", { shown: rows.length, total: evaluation.rows })}
            </Text>
          )}
        </>
      )}

      <Drawer
        opened={openRow !== null}
        onClose={() => setOpenRow(null)}
        position="right"
        size="lg"
        title={openRow ? t("rowTitle", { index: openRow.index }) : ""}
        closeButtonProps={{ "aria-label": t("close") }}
      >
        {openRow && (
          <Stack gap="md">
            <div>
              <Text size="xs" c="dimmed" mb={4}>
                {t("query")}
              </Text>
              <Text size="sm">{openRow.query}</Text>
            </div>
            <div>
              <Text size="xs" c="dimmed" mb={4}>
                {t("response")}
              </Text>
              <Spoiler
                maxHeight={60}
                showLabel={t("showMore")}
                hideLabel={t("showLess")}
              >
                <Text size="sm">{openRow.response}</Text>
              </Spoiler>
            </div>
            <DataList>
              {evaluation.metrics.map((metric) => {
                const value = openRow.scores[metric] ?? 0;
                return (
                  <DataList.Item key={metric}>
                    <DataList.ItemLabel>
                      {tMetrics(`${metric}.title`)}
                    </DataList.ItemLabel>
                    <DataList.ItemValue>
                      <Badge variant="light" color={scoreColor(value)}>
                        {value >= PASS_SCORE
                          ? t("pass", { score: value })
                          : t("fail", { score: value })}
                      </Badge>
                    </DataList.ItemValue>
                  </DataList.Item>
                );
              })}
            </DataList>
          </Stack>
        )}
      </Drawer>
    </Stack>
  );
}
