"use client";

import {
  ActionBar,
  ActionIcon,
  Anchor,
  Button,
  Checkbox,
  EmptyState,
  Group,
  Menu,
  Paper,
  Select,
  Stack,
  Table,
  Text,
  TextInput,
} from "@mantine/core";
import {
  IconDots,
  IconMessageChatbot,
  IconPlus,
  IconRocket,
  IconSearch,
  IconTrash,
} from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQueryStates } from "nuqs";
import { useRef, useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import { deploymentSearchParams } from "../lib/search-params";
import {
  type Deployment,
  deploymentStatuses,
  filterDeployments,
} from "../lib/state";
import { DeleteDeploymentDialog } from "./delete-deployment-dialog";
import { DeploymentForm } from "./deployment-form";
import { DeploymentStatusBadge } from "./deployment-status";

export function DeploymentList() {
  const t = useTranslations("Deployments");
  const format = useFormatter();
  const router = useRouter();
  const { deployments } = usePortal();
  const [params, setParams] = useQueryStates(deploymentSearchParams);
  const [creating, setCreating] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [pendingDelete, setPendingDelete] = useState<readonly Deployment[]>([]);
  const searchField = useRef<HTMLInputElement>(null);

  const formOpened = creating || params.deploy !== null;
  const visible = filterDeployments(deployments, params);
  const selected = visible.filter((item) => selectedIds.includes(item.id));
  const allSelected = visible.length > 0 && selected.length === visible.length;

  function closeForm() {
    setCreating(false);
    void setParams({ deploy: null });
  }

  function clearFilters() {
    void setParams({ q: null, status: null });
    searchField.current?.focus();
  }

  function toggle(id: string, checked: boolean) {
    setSelectedIds((current) =>
      checked ? [...current, id] : current.filter((item) => item !== id),
    );
  }

  return (
    <Stack gap="md">
      <PageHeader
        title={t("title")}
        actions={
          <Button
            variant="filled"
            leftSection={<IconPlus size={16} aria-hidden />}
            onClick={() => setCreating(true)}
          >
            {t("deployModel")}
          </Button>
        }
      />

      {deployments.length === 0 ? (
        <EmptyState
          icon={<IconRocket size={24} aria-hidden />}
          title={t("empty")}
          py="xl"
        >
          <EmptyState.Actions>
            <Button variant="default" component={Link} href="/models">
              {t("browseModels")}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      ) : (
        <>
          <Group gap="sm" wrap="wrap">
            <TextInput
              ref={searchField}
              aria-label={t("search")}
              placeholder={t("searchPlaceholder")}
              leftSection={<IconSearch size={16} aria-hidden />}
              value={params.q}
              onChange={(event) =>
                void setParams({ q: event.currentTarget.value || null })
              }
              style={{ flex: "1 1 240px" }}
            />
            <Select
              aria-label={t("status")}
              value={params.status}
              w={170}
              allowDeselect={false}
              onChange={(value) => void setParams({ status: value })}
              data={[
                { value: "all", label: t("allStatuses") },
                ...deploymentStatuses.map((status) => ({
                  value: status,
                  label: t(`statuses.${status}`),
                })),
              ]}
            />
          </Group>

          <Paper p={0}>
            {visible.length === 0 ? (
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
                minWidth={900}
                type="native"
                tabIndex={0}
                role="region"
                aria-label={t("tableLabel")}
              >
                <Table highlightOnHover>
                  <Table.Thead>
                    <Table.Tr>
                      <Table.Th w={40}>
                        <Checkbox
                          aria-label={t("selectAll")}
                          checked={allSelected}
                          indeterminate={selected.length > 0 && !allSelected}
                          onChange={(event) =>
                            setSelectedIds(
                              event.currentTarget.checked
                                ? visible.map((item) => item.id)
                                : [],
                            )
                          }
                        />
                      </Table.Th>
                      <Table.Th scope="col">{t("name")}</Table.Th>
                      <Table.Th scope="col">{t("model")}</Table.Th>
                      <Table.Th scope="col">{t("status")}</Table.Th>
                      <Table.Th scope="col">{t("type")}</Table.Th>
                      <Table.Th scope="col">{t("rateLimit")}</Table.Th>
                      <Table.Th scope="col">{t("created")}</Table.Th>
                      <Table.Th scope="col" w={48} aria-label={t("actions")} />
                    </Table.Tr>
                  </Table.Thead>
                  <Table.Tbody>
                    {visible.map((deployment) => {
                      const checked = selectedIds.includes(deployment.id);
                      return (
                        <Table.Tr
                          key={deployment.id}
                          bg={
                            checked
                              ? "var(--antd-control-item-bg-hover)"
                              : undefined
                          }
                        >
                          <Table.Td>
                            <Checkbox
                              aria-label={t("selectRow", {
                                name: deployment.name,
                              })}
                              checked={checked}
                              onChange={(event) =>
                                toggle(
                                  deployment.id,
                                  event.currentTarget.checked,
                                )
                              }
                            />
                          </Table.Td>
                          <Table.Td>
                            <Anchor
                              component={Link}
                              href={`/deployments/${deployment.id}`}
                              size="sm"
                              fw={600}
                            >
                              {deployment.name}
                            </Anchor>
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">{deployment.modelName}</Text>
                            <Text size="xs" c="dimmed">
                              {deployment.modelVersion}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <DeploymentStatusBadge status={deployment.status} />
                          </Table.Td>
                          <Table.Td>{t(`types.${deployment.type}`)}</Table.Td>
                          <Table.Td>
                            {t("tpm", { value: deployment.tpmK })}
                          </Table.Td>
                          <Table.Td>
                            <Text size="sm">
                              {format.dateTime(new Date(deployment.createdAt), {
                                dateStyle: "medium",
                              })}
                            </Text>
                            <Text size="xs" c="dimmed">
                              {deployment.createdBy}
                            </Text>
                          </Table.Td>
                          <Table.Td>
                            <Menu position="bottom-end">
                              <Menu.Target>
                                <ActionIcon
                                  variant="subtle"
                                  color="gray"
                                  aria-label={t("moreActions", {
                                    name: deployment.name,
                                  })}
                                >
                                  <IconDots size={16} aria-hidden />
                                </ActionIcon>
                              </Menu.Target>
                              <Menu.Dropdown>
                                <Menu.Item
                                  component={Link}
                                  href={`/playground?deployment=${deployment.id}`}
                                  disabled={deployment.status !== "succeeded"}
                                  leftSection={
                                    <IconMessageChatbot size={14} aria-hidden />
                                  }
                                >
                                  {t("openPlayground")}
                                </Menu.Item>
                                <Menu.Item
                                  color="red"
                                  leftSection={
                                    <IconTrash size={14} aria-hidden />
                                  }
                                  onClick={() => setPendingDelete([deployment])}
                                >
                                  {t("delete")}
                                </Menu.Item>
                              </Menu.Dropdown>
                            </Menu>
                          </Table.Td>
                        </Table.Tr>
                      );
                    })}
                  </Table.Tbody>
                </Table>
              </Table.ScrollContainer>
            )}
          </Paper>
        </>
      )}

      <ActionBar
        opened={selected.length > 0}
        closeOnEscape
        onClose={() => setSelectedIds([])}
        position={{ bottom: 24, left: "50%" }}
        style={{ transform: "translateX(-50%)" }}
        aria-label={t("bulkActions")}
      >
        <Group gap="sm" wrap="nowrap" px="sm" py={6}>
          <Text size="sm" fw={600}>
            {t("selectedCount", { count: selected.length })}
          </Text>
          <Button
            size="xs"
            color="red"
            variant="filled"
            leftSection={<IconTrash size={14} aria-hidden />}
            onClick={() => setPendingDelete(selected)}
          >
            {t("delete")}
          </Button>
          <ActionBar.Divider />
          <ActionBar.CloseButton aria-label={t("clearSelection")} />
        </Group>
      </ActionBar>

      {formOpened && (
        <DeploymentForm
          key={params.deploy ?? "new"}
          opened
          initialModelId={params.deploy}
          onClose={closeForm}
          onCreated={(deployment) => {
            // Navigate only: clearing `?deploy=` here would race the push and land back on the list.
            router.push(`/deployments/${deployment.id}`);
          }}
        />
      )}
      <DeleteDeploymentDialog
        deployments={pendingDelete}
        onClose={() => setPendingDelete([])}
        onDeleted={() =>
          setSelectedIds((current) =>
            current.filter(
              (id) => !pendingDelete.some((item) => item.id === id),
            ),
          )
        }
      />
    </Stack>
  );
}
