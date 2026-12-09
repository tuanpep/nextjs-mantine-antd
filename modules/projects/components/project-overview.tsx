"use client";

import {
  Anchor,
  Avatar,
  Badge,
  Button,
  Card,
  CloseButton,
  Grid,
  Group,
  List,
  Progress,
  RingProgress,
  SimpleGrid,
  Stack,
  Table,
  Text,
  ThemeIcon,
  Timeline,
  Title,
  Tooltip,
} from "@mantine/core";
import {
  IconChartBar,
  IconCheck,
  IconMessageChatbot,
  IconRocket,
} from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import { useState } from "react";

import { DEMO_NOW } from "@/modules/deployments/lib/fixtures";
import {
  dailyUsage,
  deploymentStatusColors,
  quotaByRegion,
  sumUsage,
} from "@/modules/deployments/lib/state";
import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import { recentActivity } from "../lib/activity";

const CURRENT_USER = "You";
const MAX_AVATARS = 4;

function GetStarted() {
  const t = useTranslations("Overview.checklist");
  const { deployments, evaluations, members, playgroundUsed } = usePortal();
  const [dismissed, setDismissed] = useState(false);

  const steps = [
    {
      key: "deploy",
      done: deployments.some((item) => item.createdBy === CURRENT_USER),
      href: "/models",
    },
    { key: "playground", done: playgroundUsed, href: "/playground" },
    {
      key: "evaluate",
      done: evaluations.some((item) => item.createdBy === CURRENT_USER),
      href: "/evaluations/new",
    },
    {
      key: "invite",
      done: members.some((member) => member.pending),
      href: "/settings?tab=members",
    },
  ];
  const completed = steps.filter((step) => step.done).length;

  if (dismissed) return null;

  return (
    <Card padding="md">
      <Group justify="space-between" align="start" mb="xs">
        <div>
          <Title order={2}>{t("title")}</Title>
          <Text size="sm" c="dimmed">
            {t("progress", { completed, total: steps.length })}
          </Text>
        </div>
        <CloseButton
          aria-label={t("dismiss")}
          onClick={() => setDismissed(true)}
        />
      </Group>
      <Progress
        value={(completed / steps.length) * 100}
        size={6}
        mb="md"
        aria-label={t("progress", { completed, total: steps.length })}
      />
      <List
        spacing="sm"
        listStyleType="none"
        p={0}
        styles={{ itemWrapper: { flex: 1 }, itemLabel: { flex: 1 } }}
      >
        {steps.map((step) => (
          <List.Item
            key={step.key}
            icon={
              <ThemeIcon
                size={22}
                radius="xl"
                variant={step.done ? "filled" : "default"}
                color={step.done ? "green" : "gray"}
                aria-hidden
              >
                {step.done ? <IconCheck size={14} /> : null}
              </ThemeIcon>
            }
          >
            <Group justify="space-between" wrap="nowrap" gap="sm">
              <div>
                <Text
                  size="sm"
                  fw={600}
                  td={step.done ? "line-through" : undefined}
                  c={step.done ? "dimmed" : undefined}
                >
                  {t(`${step.key}.title`)}
                </Text>
                {!step.done && (
                  <Text size="xs" c="dimmed">
                    {t(`${step.key}.body`)}
                  </Text>
                )}
              </div>
              {!step.done && (
                <Button
                  component={Link}
                  href={step.href}
                  size="xs"
                  variant="default"
                >
                  {t(`${step.key}.action`)}
                </Button>
              )}
            </Group>
          </List.Item>
        ))}
      </List>
    </Card>
  );
}

function QuotaCard() {
  const t = useTranslations("Overview");
  const format = useFormatter();
  const { deployments } = usePortal();
  const regions = quotaByRegion(deployments);

  return (
    <Card padding="md">
      <Title order={2} mb="sm">
        {t("quota")}
      </Title>
      {regions.length === 0 ? (
        <Text size="sm" c="dimmed">
          {t("noQuota")}
        </Text>
      ) : (
        <Stack gap="sm">
          {regions.map((region) => {
            const share = region.usedK / region.quotaK;
            return (
              <Group key={region.region} gap="sm" wrap="nowrap">
                <RingProgress
                  size={48}
                  thickness={5}
                  roundCaps
                  sections={[
                    {
                      value: Math.min(100, share * 100),
                      color: share > 0.8 ? "orange" : "blue",
                    },
                  ]}
                  label={
                    <Text size="xs" ta="center" fw={600}>
                      {format.number(share, { style: "percent" })}
                    </Text>
                  }
                />
                <div>
                  <Text size="sm" fw={600}>
                    {region.region}
                  </Text>
                  <Text size="xs" c="dimmed">
                    {t("quotaUsed", {
                      used: format.number(region.usedK),
                      total: format.number(region.quotaK),
                    })}
                  </Text>
                </div>
              </Group>
            );
          })}
        </Stack>
      )}
    </Card>
  );
}

function ActivityCard() {
  const t = useTranslations("Overview.activity");
  const format = useFormatter();
  const { deployments, evaluations } = usePortal();
  const items = recentActivity(deployments, evaluations);

  return (
    <Card padding="md">
      <Title order={2} mb="md">
        {t("title")}
      </Title>
      <Timeline bulletSize={22} lineWidth={2} active={-1}>
        {items.map((item) => (
          <Timeline.Item
            key={item.id}
            bullet={
              item.kind === "deployment" ? (
                <IconRocket size={12} aria-hidden />
              ) : (
                <IconChartBar size={12} aria-hidden />
              )
            }
            title={
              <Anchor component={Link} href={item.href} size="sm" fw={600}>
                {item.name}
              </Anchor>
            }
          >
            <Text size="xs" c="dimmed">
              {t(item.kind, { actor: item.actor })} ·{" "}
              {format.relativeTime(new Date(item.at), DEMO_NOW)}
            </Text>
          </Timeline.Item>
        ))}
      </Timeline>
    </Card>
  );
}

function TeamCard() {
  const t = useTranslations("Overview");
  const { members } = usePortal();
  const shown = members.slice(0, MAX_AVATARS);
  const hidden = members.slice(MAX_AVATARS);

  return (
    <Card padding="md">
      <Group justify="space-between" mb="sm">
        <Title order={2}>{t("team")}</Title>
        <Anchor component={Link} href="/settings?tab=members" size="sm">
          {t("manage")}
        </Anchor>
      </Group>
      <Tooltip.Group openDelay={200} closeDelay={100}>
        <Avatar.Group spacing={6}>
          {shown.map((member) => (
            <Tooltip key={member.id} label={member.name}>
              <Avatar name={member.name} color="initials" />
            </Tooltip>
          ))}
          {hidden.length > 0 && (
            <Tooltip label={hidden.map((member) => member.name).join(", ")}>
              <Avatar>+{hidden.length}</Avatar>
            </Tooltip>
          )}
        </Avatar.Group>
      </Tooltip.Group>
    </Card>
  );
}

export function ProjectOverview() {
  const t = useTranslations("Overview");
  const tStatus = useTranslations("Deployments.statuses");
  const format = useFormatter();
  const { deployments, project } = usePortal();

  const rows = deployments
    .map((deployment) => ({
      deployment,
      totals: sumUsage(dailyUsage(deployment, DEMO_NOW)),
    }))
    .sort((a, b) => b.totals.requests - a.totals.requests);
  const totals = rows.reduce(
    (sum, row) => ({
      requests: sum.requests + row.totals.requests,
      tokens: sum.tokens + row.totals.tokens,
      errors: sum.errors + row.totals.errors,
    }),
    { requests: 0, tokens: 0, errors: 0 },
  );
  const running = deployments.filter(
    (deployment) => deployment.status === "succeeded",
  ).length;
  const peak = Math.max(1, ...rows.map((row) => row.totals.requests));

  const stats = [
    {
      label: t("runningDeployments"),
      value: t("ofTotal", { count: running, total: deployments.length }),
    },
    { label: t("requests"), value: format.number(totals.requests) },
    {
      label: t("tokens"),
      value: format.number(totals.tokens, { notation: "compact" }),
    },
    {
      label: t("errorRate"),
      value: totals.requests
        ? format.number(totals.errors / totals.requests, {
            style: "percent",
            maximumFractionDigits: 2,
          })
        : "—",
    },
  ];

  return (
    <Stack gap="lg">
      <PageHeader
        title={project.name}
        actions={
          <>
            <Button
              component={Link}
              href="/playground"
              leftSection={<IconMessageChatbot size={16} aria-hidden />}
            >
              {t("openPlayground")}
            </Button>
            <Button
              component={Link}
              href="/deployments?deploy="
              variant="filled"
              leftSection={<IconRocket size={16} aria-hidden />}
            >
              {t("deployModel")}
            </Button>
          </>
        }
      />

      <Grid gap="lg">
        <Grid.Col span={{ base: 12, lg: 8 }}>
          <Stack gap="lg">
            <GetStarted />

            <Stack gap="sm">
              <Group justify="space-between">
                <Title order={2}>{t("usage")}</Title>
                <Text size="xs" c="dimmed">
                  {t("last7Days")}
                </Text>
              </Group>
              <SimpleGrid cols={{ base: 2, md: 4 }} spacing="sm">
                {stats.map((stat) => (
                  <Card key={stat.label} padding="md">
                    <Text size="xs" c="dimmed">
                      {stat.label}
                    </Text>
                    <Text size="lg" fw={600}>
                      {stat.value}
                    </Text>
                  </Card>
                ))}
              </SimpleGrid>
            </Stack>

            <Card padding={0}>
              <Group justify="space-between" px="md" py="sm">
                <Title order={2}>{t("deployments")}</Title>
                <Anchor component={Link} href="/deployments" size="sm">
                  {t("viewAll")}
                </Anchor>
              </Group>
              {rows.length === 0 ? (
                <Text size="sm" c="dimmed" px="md" pb="md" role="status">
                  {t("noDeployments")}
                </Text>
              ) : (
                <Table.ScrollContainer minWidth={560} type="native">
                  <Table highlightOnHover>
                    <Table.Thead>
                      <Table.Tr>
                        <Table.Th scope="col">{t("name")}</Table.Th>
                        <Table.Th scope="col">{t("model")}</Table.Th>
                        <Table.Th scope="col">{t("status")}</Table.Th>
                        <Table.Th scope="col" w="35%">
                          {t("requests")}
                        </Table.Th>
                      </Table.Tr>
                    </Table.Thead>
                    <Table.Tbody>
                      {rows.map(({ deployment, totals: usage }) => (
                        <Table.Tr key={deployment.id}>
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
                          <Table.Td>{deployment.modelName}</Table.Td>
                          <Table.Td>
                            <Badge
                              color={deploymentStatusColors[deployment.status]}
                            >
                              {tStatus(deployment.status)}
                            </Badge>
                          </Table.Td>
                          <Table.Td>
                            <Group gap="xs" wrap="nowrap">
                              <Progress
                                value={(usage.requests / peak) * 100}
                                size={6}
                                style={{ flex: 1 }}
                                aria-hidden
                              />
                              <Text size="sm" w={64} ta="right">
                                {format.number(usage.requests)}
                              </Text>
                            </Group>
                          </Table.Td>
                        </Table.Tr>
                      ))}
                    </Table.Tbody>
                  </Table>
                </Table.ScrollContainer>
              )}
            </Card>
          </Stack>
        </Grid.Col>

        <Grid.Col span={{ base: 12, lg: 4 }}>
          <Stack gap="lg">
            <QuotaCard />
            <ActivityCard />
            <TeamCard />
          </Stack>
        </Grid.Col>
      </Grid>
    </Stack>
  );
}
