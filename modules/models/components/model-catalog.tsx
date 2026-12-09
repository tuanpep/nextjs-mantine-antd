"use client";

import {
  ActionBar,
  Anchor,
  Button,
  Card,
  Checkbox,
  Chip,
  EmptyState,
  Group,
  Highlight,
  ScrollArea,
  Select,
  SimpleGrid,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { IconBox, IconScale, IconSearch } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useQueryStates } from "nuqs";
import { useRef, useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import { modelSearchParams } from "../lib/search-params";
import {
  filterModels,
  MAX_COMPARE,
  modelProviders,
  modelSorts,
  modelTasks,
} from "../lib/state";
import { ModelCompareDrawer } from "./model-compare-drawer";
import { ModelPrice, ModelTaskBadges, useTokenCount } from "./model-format";

export function ModelCatalog() {
  const t = useTranslations("Models");
  const { models } = usePortal();
  const [filters, setFilters] = useQueryStates(modelSearchParams);
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [comparing, setComparing] = useState(false);
  const searchField = useRef<HTMLInputElement>(null);
  const tokens = useTokenCount();

  const visible = filterModels(models, filters);
  const compared = models.filter((model) => compareIds.includes(model.id));

  function clearFilters() {
    void setFilters({ q: null, task: null, provider: null });
    searchField.current?.focus();
  }

  function toggleCompare(id: string, checked: boolean) {
    setCompareIds((current) =>
      checked ? [...current, id] : current.filter((item) => item !== id),
    );
  }

  return (
    <Stack gap="md">
      <PageHeader title={t("title")} />

      <Stack gap="sm">
        <Group gap="sm" wrap="wrap">
          <TextInput
            ref={searchField}
            aria-label={t("search")}
            placeholder={t("searchPlaceholder")}
            leftSection={<IconSearch size={16} aria-hidden />}
            value={filters.q}
            onChange={(event) =>
              void setFilters({ q: event.currentTarget.value || null })
            }
            style={{ flex: "1 1 240px" }}
          />
          <Select
            aria-label={t("provider")}
            value={filters.provider}
            w={210}
            allowDeselect={false}
            onChange={(value) => void setFilters({ provider: value })}
            data={[
              { value: "all", label: t("allProviders") },
              ...modelProviders(models),
            ]}
          />
          <Select
            aria-label={t("sort")}
            value={filters.sort}
            w={190}
            allowDeselect={false}
            onChange={(value) => void setFilters({ sort: value })}
            data={modelSorts.map((sort) => ({
              value: sort,
              label: t(`sorts.${sort}`),
            }))}
          />
        </Group>
        <ScrollArea type="never" offsetScrollbars={false}>
          <Chip.Group
            value={filters.task}
            onChange={(value) => void setFilters({ task: value })}
          >
            <Group
              gap="xs"
              wrap="nowrap"
              role="radiogroup"
              aria-label={t("task")}
            >
              <Chip value="all">{t("allTasks")}</Chip>
              {modelTasks.map((task) => (
                <Chip key={task} value={task}>
                  {t(`tasks.${task}`)}
                </Chip>
              ))}
            </Group>
          </Chip.Group>
        </ScrollArea>
      </Stack>

      <Text size="sm" c="dimmed" aria-live="polite">
        {t("resultCount", { count: visible.length })}
      </Text>

      {visible.length === 0 ? (
        <EmptyState
          icon={<IconBox size={24} aria-hidden />}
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
        <SimpleGrid cols={{ base: 1, sm: 2, xl: 3 }} spacing="md">
          {visible.map((model) => {
            const selected = compareIds.includes(model.id);
            return (
              <Card key={model.id} component="article" padding="md">
                <Stack gap="sm" h="100%">
                  <Group justify="space-between" wrap="nowrap" align="start">
                    <div>
                      <Anchor
                        component={Link}
                        href={`/models/${model.id}`}
                        fw={600}
                        size="md"
                      >
                        <Highlight
                          component="span"
                          highlight={filters.q.trim()}
                          inherit
                        >
                          {model.name}
                        </Highlight>
                      </Anchor>
                      <Text size="xs" c="dimmed">
                        {model.provider}
                      </Text>
                    </div>
                    <Checkbox
                      label={t("compare")}
                      size="xs"
                      checked={selected}
                      disabled={!selected && compareIds.length >= MAX_COMPARE}
                      aria-label={t("compareModel", { name: model.name })}
                      onChange={(event) =>
                        toggleCompare(model.id, event.currentTarget.checked)
                      }
                    />
                  </Group>
                  <Text size="sm" c="dimmed" lineClamp={2}>
                    {model.description}
                  </Text>
                  <ModelTaskBadges tasks={model.tasks} />
                  <Group gap="lg" mt="auto" pt="xs">
                    {model.contextWindow > 0 && (
                      <div>
                        <Text size="xs" c="dimmed">
                          {t("context")}
                        </Text>
                        <Text size="sm">{tokens(model.contextWindow)}</Text>
                      </div>
                    )}
                    {model.quality !== null && (
                      <div>
                        <Text size="xs" c="dimmed">
                          {t("quality")}
                        </Text>
                        <Text size="sm">{model.quality}</Text>
                      </div>
                    )}
                    <div>
                      <Text size="xs" c="dimmed">
                        {t("inputPrice")}
                      </Text>
                      <ModelPrice model={model} />
                    </div>
                  </Group>
                </Stack>
              </Card>
            );
          })}
        </SimpleGrid>
      )}

      <ActionBar
        opened={compareIds.length > 0 && !comparing}
        closeOnEscape
        onClose={() => setCompareIds([])}
        position={{ bottom: 24, left: "50%" }}
        style={{ transform: "translateX(-50%)" }}
        aria-label={t("compareBar")}
      >
        <Group gap="sm" wrap="nowrap" px="sm" py={6}>
          <Text size="sm" fw={600}>
            {t("selectedCount", { count: compareIds.length, max: MAX_COMPARE })}
          </Text>
          <Button
            variant="filled"
            size="xs"
            leftSection={<IconScale size={14} aria-hidden />}
            disabled={compareIds.length < 2}
            onClick={() => setComparing(true)}
          >
            {t("compare")}
          </Button>
          <ActionBar.Divider />
          <ActionBar.CloseButton aria-label={t("clearCompare")} />
        </Group>
      </ActionBar>

      <ModelCompareDrawer
        models={compared}
        opened={comparing}
        onClose={() => setComparing(false)}
      />
    </Stack>
  );
}
