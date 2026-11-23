"use client";

import {
  Avatar,
  Badge,
  Button,
  Divider,
  Flex,
  Group,
  NativeSelect,
  Paper,
  Stack,
  Table,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { projects, type ProjectStatus } from "@/modules/ui/data/showcase-data";

type Status = ProjectStatus;

const pageSize = 5;
const statusColors: Record<Status, string> = {
  active: "blue",
  planned: "orange",
  completed: "green",
};

export function ShowcaseList() {
  const t = useTranslations("Showcase.list");
  const format = useFormatter();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const searchField = useRef<HTMLInputElement>(null);

  const query = search.trim().toLocaleLowerCase();
  const filtered = projects.filter(
    (project) =>
      (status === "all" || project.status === status) &&
      (project.id.toLocaleLowerCase().includes(query) ||
        project.name.toLocaleLowerCase().includes(query) ||
        project.owner.toLocaleLowerCase().includes(query)),
  );
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  function clearFilters() {
    setSearch("");
    setStatus("all");
    setPage(1);
    searchField.current?.focus();
  }

  return (
    <Stack gap="md">
      <Title order={1}>{t("title")}</Title>
      <Flex direction={{ base: "column", sm: "row" }} gap="sm">
        <TextInput
          ref={searchField}
          aria-label={t("search")}
          placeholder={t("searchPlaceholder")}
          leftSection={<IconSearch size={16} aria-hidden="true" />}
          value={search}
          style={{ flex: 1 }}
          onChange={(event) => {
            setSearch(event.currentTarget.value);
            setPage(1);
          }}
        />
        <NativeSelect
          aria-label={t("status")}
          value={status}
          w={{ base: "100%", sm: 200 }}
          onChange={(event) => {
            setStatus(event.currentTarget.value);
            setPage(1);
          }}
          data={[
            { value: "all", label: t("allStatuses") },
            { value: "active", label: t("statuses.active") },
            { value: "planned", label: t("statuses.planned") },
            { value: "completed", label: t("statuses.completed") },
          ]}
        />
      </Flex>

      <Paper p={0}>
        {filtered.length === 0 ? (
          <Stack align="center" py="xl" px="md" gap="sm">
            <Text role="status">{t("noResults")}</Text>
            <Button variant="default" onClick={clearFilters}>
              {t("clearFilters")}
            </Button>
          </Stack>
        ) : (
          <>
            <Table.ScrollContainer
              minWidth={720}
              type="native"
              tabIndex={0}
              role="region"
              aria-label={t("tableLabel")}
            >
              <Table highlightOnHover verticalSpacing="sm">
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th scope="col">{t("id")}</Table.Th>
                    <Table.Th scope="col">{t("project")}</Table.Th>
                    <Table.Th scope="col">{t("owner")}</Table.Th>
                    <Table.Th scope="col">{t("updated")}</Table.Th>
                    <Table.Th scope="col">{t("status")}</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {visible.map((project) => (
                    <Table.Tr key={project.id}>
                      <Table.Td>
                        <Text size="sm" c="dimmed" ff="monospace">
                          {project.id}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm" fw={600}>
                          {project.name}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Group gap="xs" wrap="nowrap">
                          <Avatar size="sm" color="blue" aria-hidden="true">
                            {project.owner
                              .split(" ")
                              .map((part) => part[0])
                              .join("")}
                          </Avatar>
                          <Text size="sm">{project.owner}</Text>
                        </Group>
                      </Table.Td>
                      <Table.Td>
                        <Text size="sm">
                          {format.dateTime(
                            new Date(`${project.updated}T00:00:00Z`),
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                              timeZone: "UTC",
                            },
                          )}
                        </Text>
                      </Table.Td>
                      <Table.Td>
                        <Badge
                          color={statusColors[project.status]}
                          variant="light"
                        >
                          {t(`statuses.${project.status}`)}
                        </Badge>
                      </Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </Table>
            </Table.ScrollContainer>
            <Divider />
            <Group justify="space-between" gap="sm" p="sm">
              <Text size="sm" c="dimmed" aria-live="polite">
                {t("resultCount", { count: filtered.length })}
              </Text>
              <Group gap="xs">
                <Button
                  variant="default"
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                >
                  {t("previous")}
                </Button>
                <Text size="sm" aria-live="polite">
                  {t("pageCount", { page, total: totalPages })}
                </Text>
                <Button
                  variant="default"
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  {t("next")}
                </Button>
              </Group>
            </Group>
          </>
        )}
      </Paper>
    </Stack>
  );
}
