"use client";

import {
  Anchor,
  Badge,
  Button,
  EmptyState,
  Group,
  Pagination,
  Paper,
  SegmentedControl,
  Stack,
  Table,
  Text,
  TextInput,
} from "@mantine/core";
import { IconChartBar, IconPlus, IconSearch } from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import { useQueryStates } from "nuqs";
import { useRef } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import {
  EVALUATIONS_PAGE_SIZE,
  evaluationSearchParams,
} from "../lib/search-params";
import {
  evaluationStatuses,
  filterEvaluations,
  overallScore,
  paginate,
  scoreColor,
} from "../lib/state";
import { EvaluationStatusBadge } from "./evaluation-status";

export function EvaluationList() {
  const t = useTranslations("Evaluations");
  const format = useFormatter();
  const { evaluations } = usePortal();
  const [params, setParams] = useQueryStates(evaluationSearchParams);
  const searchField = useRef<HTMLInputElement>(null);

  const filtered = filterEvaluations(evaluations, params);
  const { items, page, totalPages } = paginate(
    filtered,
    params.page,
    EVALUATIONS_PAGE_SIZE,
  );

  function clearFilters() {
    void setParams({ q: null, status: null, page: null });
    searchField.current?.focus();
  }

  return (
    <Stack gap="md">
      <PageHeader
        title={t("title")}
        actions={
          <Button
            component={Link}
            href="/evaluations/new"
            variant="filled"
            leftSection={<IconPlus size={16} aria-hidden />}
          >
            {t("newEvaluation")}
          </Button>
        }
      />

      {evaluations.length === 0 ? (
        <EmptyState
          icon={<IconChartBar size={24} aria-hidden />}
          title={t("empty")}
          py="xl"
        >
          <EmptyState.Actions>
            <Button component={Link} href="/evaluations/new" variant="default">
              {t("newEvaluation")}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      ) : (
        <>
          <Group gap="sm" wrap="wrap" justify="space-between">
            <TextInput
              ref={searchField}
              aria-label={t("search")}
              placeholder={t("searchPlaceholder")}
              leftSection={<IconSearch size={16} aria-hidden />}
              value={params.q}
              onChange={(event) =>
                void setParams({
                  q: event.currentTarget.value || null,
                  page: null,
                })
              }
              style={{ flex: "1 1 240px" }}
              maw={420}
            />
            <SegmentedControl
              aria-label={t("status")}
              value={params.status}
              onChange={(value) =>
                void setParams({ status: value, page: null })
              }
              data={[
                { value: "all", label: t("allStatuses") },
                ...evaluationStatuses.map((status) => ({
                  value: status,
                  label: t(`statuses.${status}`),
                })),
              ]}
            />
          </Group>

          <Paper p={0}>
            {filtered.length === 0 ? (
              <EmptyState
                icon={<IconSearch size={24} aria-hidden />}
                title={t("noResults")}
                py="xl"
              >
                <EmptyState.Actions>
                  <Button variant="default" onClick={clearFilters}>
                    {t("clearFilters")}
                  </Button>
                </EmptyState.Actions>
              </EmptyState>
            ) : (
              <Table.ScrollContainer
                minWidth={820}
                type="native"
                tabIndex={0}
                role="region"
                aria-label={t("tableLabel")}
              >
                <Table highlightOnHover>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th scope="col">{t("name")}</Table.Th>
                      <Table.Th scope="col">{t("target")}</Table.Th>
                      <Table.Th scope="col">{t("dataset")}</Table.Th>
                      <Table.Th scope="col">{t("status")}</Table.Th>
                      <Table.Th scope="col">{t("score")}</Table.Th>
                      <Table.Th scope="col">{t("created")}</Table.Th>
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {items.map((evaluation) => {
                      const score = overallScore(evaluation);
                      return (
                        <Table.Tr key={evaluation.id}>
                          <Table.Td>
                            <Anchor
                              component={Link}
                              href={`/evaluations/${evaluation.id}`}
                              size="sm"
                              fw={600}
                            >
                              {evaluation.name}
                            </Anchor>
                          </Table.Td>
                          <Table.Td>{evaluation.deploymentName}</Table.Td>
                          <Table.Td>
                            <Text size="sm">{evaluation.datasetName}</Text>
                            <Text size="xs" c="dimmed">
                              {t("rows", { count: evaluation.rows })}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <EvaluationStatusBadge status={evaluation.status} />
                          </Table.Td>
                          <Table.Td>
                            {score === null ? (
                              <Text size="sm" c="dimmed">
                                —
                              </Text>
                            ) : (
                              <Badge
                                variant="outline"
                                color={scoreColor(score)}
                              >
                                {t("scoreValue", { score })}
                              </Badge>
                            )}
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">
                              {format.dateTime(new Date(evaluation.createdAt), {
                                dateStyle: "medium",
                                timeStyle: "short",
                              })}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {evaluation.createdBy}
                            </Text>
                          </Table.Td>
                        </Table.Tr>
                      );
                    })}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            )}
          </Paper>

          {filtered.length > 0 && (
            <Group justify="space-between">
              <Text size="sm" c="dimmed">
                {t("range", {
                  from: (page - 1) * EVALUATIONS_PAGE_SIZE + 1,
                  to: (page - 1) * EVALUATIONS_PAGE_SIZE + items.length,
                  total: filtered.length,
                })}
              </Text>
              {totalPages > 1 && (
                <Pagination
                  total={totalPages}
                  value={page}
                  onChange={(value) => void setParams({ page: value })}
                  size="sm"
                  getControlProps={(control) => ({
                    "aria-label": t(`pagination.${control}`),
                  })}
                  getItemProps={(value) => ({
                    "aria-label": t("pagination.page", { page: value }),
                  })}
                />
              )}
            </Group>
          )}
        </>
      )}
    </Stack>
  );
}
