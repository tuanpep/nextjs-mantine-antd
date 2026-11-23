"use client";

import { useState } from "react";
import {
  Box,
  Flex,
  Group,
  Paper,
  Progress,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Table,
  Text,
  Title,
} from "@mantine/core";
import { useFormatter, useTranslations } from "next-intl";

import {
  ordersInPeriod,
  salesPeriods,
  salesSummary,
} from "@/modules/ui/data/showcase-data";

const channels = [
  { id: "direct", color: "blue" },
  { id: "organic", color: "cyan" },
  { id: "referral", color: "orange" },
  { id: "other", color: "gray" },
] as const;

export function ShowcaseDashboard() {
  const t = useTranslations("Showcase.dashboard");
  const format = useFormatter();
  const [period, setPeriod] = useState<keyof typeof salesPeriods>("7");
  const data = salesSummary(salesPeriods[period]);
  const recentOrders = ordersInPeriod(period === "7" ? 7 : 30);
  const peak = Math.max(...data.activity);
  const metrics = [
    {
      label: t("revenue"),
      value: format.number(data.revenue, {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }),
    },
    { label: t("orders"), value: format.number(data.orders) },
    { label: t("customers"), value: format.number(data.customers) },
    {
      label: t("conversion"),
      value: format.number(data.conversion / 100, {
        style: "percent",
        maximumFractionDigits: 1,
      }),
    },
  ];

  return (
    <Stack gap="lg">
      <Flex
        direction={{ base: "column", sm: "row" }}
        justify="space-between"
        align={{ base: "stretch", sm: "center" }}
        gap="sm"
      >
        <Title order={1}>{t("title")}</Title>
        <SegmentedControl
          aria-label={t("period")}
          value={period}
          onChange={(value) => {
            if (value === "7" || value === "30") setPeriod(value);
          }}
          data={[
            { value: "7", label: t("sevenDays") },
            { value: "30", label: t("thirtyDays") },
          ]}
        />
      </Flex>

      <SimpleGrid cols={{ base: 2, lg: 4 }}>
        {metrics.map((metric) => (
          <Paper key={metric.label} p="md">
            <Text size="sm" c="dimmed">
              {metric.label}
            </Text>
            <Text size="xl" fw={600} mt={4}>
              {metric.value}
            </Text>
          </Paper>
        ))}
      </SimpleGrid>

      <Flex direction={{ base: "column", md: "row" }} gap="md" align="stretch">
        <Paper
          p="md"
          style={{ flex: "1 1 66%" }}
          component="section"
          aria-labelledby="activity-title"
        >
          <Title id="activity-title" order={2} size="h4" mb="md">
            {t("activity")}
          </Title>
          <Flex
            component="ol"
            direction={{ base: "column", md: "row" }}
            align={{ md: "flex-end" }}
            gap="sm"
            p={0}
            m={0}
            h={{ md: 200 }}
            style={{
              listStyle: "none",
              borderBottom: "1px solid var(--mantine-color-default-border)",
            }}
          >
            {data.activity.map((value, index) => (
              <li key={index} style={{ flex: 1, minWidth: 0 }}>
                <Stack gap={4} justify="flex-end" h={{ md: "100%" }}>
                  <Text size="xs" ta={{ md: "center" }}>
                    {t("activityValue", { value })}
                  </Text>
                  <Progress
                    hiddenFrom="md"
                    value={(value / peak) * 100}
                    aria-hidden
                  />
                  <Box
                    visibleFrom="md"
                    aria-hidden
                    w="100%"
                    maw={36}
                    h={Math.max(8, Math.round((value / peak) * 120))}
                    bg="blue.6"
                    mx="auto"
                    style={{
                      borderRadius:
                        "var(--mantine-radius-sm) var(--mantine-radius-sm) 0 0",
                    }}
                  />
                  <Text size="xs" c="dimmed" ta={{ md: "center" }}>
                    {t(period === "7" ? "activityDay" : "activityInterval", {
                      number: index + 1,
                    })}
                  </Text>
                </Stack>
              </li>
            ))}
          </Flex>
        </Paper>

        <Paper
          p="md"
          style={{ flex: "1 1 34%" }}
          component="section"
          aria-labelledby="channels-title"
        >
          <Title id="channels-title" order={2} size="h4" mb="md">
            {t("channels")}
          </Title>
          <Flex
            h={8}
            mb="md"
            aria-hidden
            style={{ borderRadius: 999, overflow: "hidden" }}
          >
            {channels.map(({ id, color }) => (
              <Box
                key={id}
                h="100%"
                bg={color}
                style={{ width: `${data.traffic[id]}%` }}
              />
            ))}
          </Flex>
          <Stack gap="sm">
            {channels.map(({ id, color }) => (
              <Group key={id} justify="space-between" gap="sm" wrap="nowrap">
                <Group gap="xs" wrap="nowrap" style={{ minWidth: 0 }}>
                  <Box
                    w={8}
                    h={8}
                    bg={color}
                    aria-hidden
                    style={{ borderRadius: 2, flexShrink: 0 }}
                  />
                  <Text size="sm">{t(id)}</Text>
                </Group>
                <Text size="sm" fw={600}>
                  {format.number(data.traffic[id] / 100, { style: "percent" })}
                </Text>
              </Group>
            ))}
          </Stack>
        </Paper>
      </Flex>

      <Paper p={0} component="section" aria-labelledby="recent-orders-title">
        <Title id="recent-orders-title" order={2} size="h4" p="md">
          {t("recent")}
        </Title>
        <Table.ScrollContainer minWidth={560} type="native">
          <Table verticalSpacing="sm">
            <Table.Thead>
              <Table.Tr>
                <Table.Th scope="col">{t("order")}</Table.Th>
                <Table.Th scope="col">{t("customer")}</Table.Th>
                <Table.Th scope="col">{t("amount")}</Table.Th>
                <Table.Th scope="col">{t("source")}</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {recentOrders.map((order) => (
                <Table.Tr key={order.id}>
                  <Table.Td>
                    <Stack gap={2}>
                      <Text size="sm" fw={600} ff="monospace">
                        {order.id}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {format.dateTime(
                          new Date(`${order.placedOn}T00:00:00Z`),
                          {
                            month: "short",
                            day: "numeric",
                            timeZone: "UTC",
                          },
                        )}
                      </Text>
                    </Stack>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{order.customer}</Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">
                      {format.number(order.amount, {
                        style: "currency",
                        currency: "USD",
                        maximumFractionDigits: 0,
                      })}
                    </Text>
                  </Table.Td>
                  <Table.Td>
                    <Text size="sm">{t(order.channel)}</Text>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      </Paper>
    </Stack>
  );
}
