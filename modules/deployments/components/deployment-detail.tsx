"use client";

import {
  ActionIcon,
  Anchor,
  Breadcrumbs,
  Button,
  Card,
  Code,
  CopyButton,
  DataList,
  Group,
  Progress,
  SimpleGrid,
  Stack,
  Table,
  Tabs,
  Text,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconCheck,
  IconCopy,
  IconEye,
  IconEyeOff,
  IconMessageChatbot,
  IconTrash,
} from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import { DEMO_NOW } from "../lib/fixtures";
import {
  dailyUsage,
  type Deployment,
  deploymentEndpoint,
  sampleRequest,
  sumUsage,
} from "../lib/state";
import { DeleteDeploymentDialog } from "./delete-deployment-dialog";
import { DeploymentSettings } from "./deployment-settings";
import { DeploymentStatusBadge } from "./deployment-status";

function CopyAction({ value, label }: { value: string; label: string }) {
  const t = useTranslations("Deployments.detail");
  return (
    <CopyButton value={value}>
      {({ copied, copy }) => (
        <Tooltip label={copied ? t("copied") : label}>
          <ActionIcon
            variant="subtle"
            color={copied ? "green" : "gray"}
            onClick={copy}
            aria-label={label}
          >
            {copied ? (
              <IconCheck size={14} aria-hidden />
            ) : (
              <IconCopy size={14} aria-hidden />
            )}
          </ActionIcon>
        </Tooltip>
      )}
    </CopyButton>
  );
}

/** Placeholder key shaped like a real one. Not a credential. */
function demoKey(id: string) {
  const hex = [...id]
    .map((char) => char.charCodeAt(0).toString(16))
    .join("")
    .padEnd(32, "0")
    .slice(0, 32);
  return hex;
}

function KeyField({ deployment }: { deployment: Deployment }) {
  const t = useTranslations("Deployments.detail");
  const [visible, setVisible] = useState(false);
  const key = demoKey(deployment.id);

  return (
    <Group gap={4} wrap="nowrap">
      <Text size="sm" ff="monospace" truncate>
        {visible ? key : `${"•".repeat(24)}${key.slice(-4)}`}
      </Text>
      <ActionIcon
        variant="subtle"
        color="gray"
        onClick={() => setVisible((value) => !value)}
        aria-label={visible ? t("hideKey") : t("showKey")}
        aria-pressed={visible}
      >
        {visible ? (
          <IconEyeOff size={14} aria-hidden />
        ) : (
          <IconEye size={14} aria-hidden />
        )}
      </ActionIcon>
      <CopyAction value={key} label={t("copyKey")} />
    </Group>
  );
}

function UsagePanel({ deployment }: { deployment: Deployment }) {
  const t = useTranslations("Deployments.detail");
  const format = useFormatter();
  const usage = dailyUsage(deployment, DEMO_NOW);
  const totals = sumUsage(usage);
  const peak = Math.max(1, ...usage.map((day) => day.requests));
  const latencies = usage.filter((day) => day.requests > 0);
  const p95 = latencies.length
    ? Math.round(
        latencies.reduce((sum, day) => sum + day.p95LatencyMs, 0) /
          latencies.length,
      )
    : null;

  if (totals.requests === 0) {
    return (
      <Text size="sm" c="dimmed" py="md">
        {t("noTraffic")}
      </Text>
    );
  }

  const stats = [
    { label: t("requests"), value: format.number(totals.requests) },
    {
      label: t("tokens"),
      value: format.number(totals.tokens, { notation: "compact" }),
    },
    {
      label: t("errorRate"),
      value: format.number(totals.errors / totals.requests, {
        style: "percent",
        maximumFractionDigits: 2,
      }),
    },
    { label: t("latency"), value: p95 === null ? "—" : `${p95} ms` },
  ];

  return (
    <Stack gap="md">
      <SimpleGrid cols={{ base: 2, md: 4 }} spacing="sm">
        {stats.map((stat) => (
          <Card key={stat.label} padding="sm">
            <Text size="xs" c="dimmed">
              {stat.label}
            </Text>
            <Text size="lg" fw={600}>
              {stat.value}
            </Text>
          </Card>
        ))}
      </SimpleGrid>
      <Card padding="md">
        <Title order={3} mb="sm">
          {t("dailyRequests")}
        </Title>
        <Table.ScrollContainer minWidth={520} type="native">
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th scope="col">{t("date")}</Table.Th>
                <Table.Th scope="col" w="45%">
                  {t("requests")}
                </Table.Th>
                <Table.Th scope="col">{t("tokens")}</Table.Th>
                <Table.Th scope="col">{t("latency")}</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {usage.map((day) => (
                <Table.Tr key={day.date}>
                  <Table.Td>
                    {format.dateTime(new Date(`${day.date}T00:00:00Z`), {
                      month: "short",
                      day: "numeric",
                    })}
                  </Table.Td>
                  <Table.Td>
                    <Group gap="xs" wrap="nowrap">
                      <Progress
                        value={(day.requests / peak) * 100}
                        size={6}
                        style={{ flex: 1 }}
                        aria-hidden
                      />
                      <Text size="sm" w={56} ta="right">
                        {format.number(day.requests)}
                      </Text>
                    </Group>
                  </Table.Td>
                  <Table.Td>
                    {format.number(day.tokens, { notation: "compact" })}
                  </Table.Td>
                  <Table.Td>{day.p95LatencyMs} ms</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Card>
    </Stack>
  );
}

export function DeploymentDetail({ deploymentId }: { deploymentId: string }) {
  const t = useTranslations("Deployments");
  const tDetail = useTranslations("Deployments.detail");
  const format = useFormatter();
  const router = useRouter();
  const { deployments } = usePortal();
  const [deleting, setDeleting] = useState(false);
  const deployment = deployments.find((item) => item.id === deploymentId);

  if (!deployment) {
    return (
      <Stack align="center" py="xl" gap="sm">
        <Text role="status">{tDetail("notFound")}</Text>
        <Button variant="default" component={Link} href="/deployments">
          {tDetail("backToList")}
        </Button>
      </Stack>
    );
  }

  const endpoint = deploymentEndpoint(deployment);
  const snippet = sampleRequest(deployment);

  return (
    <Stack gap="md">
      <PageHeader
        breadcrumbs={
          <Breadcrumbs>
            <Anchor component={Link} href="/deployments" size="sm">
              {t("title")}
            </Anchor>
            <Text size="sm">{deployment.name}</Text>
          </Breadcrumbs>
        }
        title={deployment.name}
        meta={<DeploymentStatusBadge status={deployment.status} />}
        actions={
          <>
            <Button
              variant="default"
              color="red"
              leftSection={<IconTrash size={14} aria-hidden />}
              onClick={() => setDeleting(true)}
            >
              {t("delete")}
            </Button>
            <Button
              variant="filled"
              component={Link}
              href={`/playground?deployment=${deployment.id}`}
              disabled={deployment.status !== "succeeded"}
              leftSection={<IconMessageChatbot size={14} aria-hidden />}
            >
              {t("openPlayground")}
            </Button>
          </>
        }
      />

      {deployment.status === "failed" && (
        <Text size="sm" c="red" role="alert">
          {tDetail("failed")}
        </Text>
      )}

      <Tabs defaultValue="details">
        <Tabs.List>
          <Tabs.Tab value="details">{tDetail("details")}</Tabs.Tab>
          <Tabs.Tab value="metrics">{tDetail("metrics")}</Tabs.Tab>
          <Tabs.Tab value="code">{tDetail("code")}</Tabs.Tab>
          <Tabs.Tab value="settings">{tDetail("settings")}</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="details" pt="md">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md">
            <Card padding="md">
              <Title order={3} mb="sm">
                {tDetail("endpoint")}
              </Title>
              <DataList labelWidth={110}>
                <DataList.Item>
                  <DataList.ItemLabel>
                    {tDetail("targetUri")}
                  </DataList.ItemLabel>
                  <DataList.ItemValue>
                    <Group gap={4} wrap="nowrap">
                      <Text size="sm" ff="monospace" truncate>
                        {endpoint}
                      </Text>
                      <CopyAction value={endpoint} label={tDetail("copyUri")} />
                    </Group>
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{tDetail("key")}</DataList.ItemLabel>
                  <DataList.ItemValue miw={0}>
                    <KeyField deployment={deployment} />
                  </DataList.ItemValue>
                </DataList.Item>
              </DataList>
            </Card>
            <Card padding="md">
              <Title order={3} mb="sm">
                {tDetail("info")}
              </Title>
              <DataList labelWidth={140}>
                <DataList.Item>
                  <DataList.ItemLabel>{t("model")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    <Anchor
                      component={Link}
                      href={`/models/${deployment.modelId}`}
                      size="sm"
                    >
                      {deployment.modelName}
                    </Anchor>{" "}
                    <Text span size="sm" c="dimmed">
                      {deployment.modelVersion}
                    </Text>
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{t("type")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {t(`types.${deployment.type}`)}
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{tDetail("region")}</DataList.ItemLabel>
                  <DataList.ItemValue>{deployment.region}</DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{t("rateLimit")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {t("tpm", { value: deployment.tpmK })}
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>
                    {tDetail("contentFilter")}
                  </DataList.ItemLabel>
                  <DataList.ItemValue>
                    {tDetail(`filters.${deployment.contentFilter}`)}
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{t("created")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {format.dateTime(new Date(deployment.createdAt), {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                    {" · "}
                    {deployment.createdBy}
                  </DataList.ItemValue>
                </DataList.Item>
              </DataList>
            </Card>
          </SimpleGrid>
        </Tabs.Panel>

        <Tabs.Panel value="metrics" pt="md">
          <UsagePanel deployment={deployment} />
        </Tabs.Panel>

        <Tabs.Panel value="code" pt="md">
          <Card padding="md">
            <Group justify="space-between" mb="sm">
              <Title order={3}>{tDetail("sampleRequest")}</Title>
              <CopyAction value={snippet} label={tDetail("copyCode")} />
            </Group>
            <Code block>{snippet}</Code>
          </Card>
        </Tabs.Panel>
        <Tabs.Panel value="settings" pt="md">
          <DeploymentSettings key={deployment.id} deployment={deployment} />
        </Tabs.Panel>
      </Tabs>

      <DeleteDeploymentDialog
        deployments={deleting ? [deployment] : []}
        onClose={() => setDeleting(false)}
        onDeleted={() => router.push("/deployments")}
      />
    </Stack>
  );
}
