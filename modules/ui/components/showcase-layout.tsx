"use client";

import {
  AppShell,
  Burger,
  Container,
  Divider,
  Drawer,
  Group,
  NavLink,
  Paper,
  ScrollArea,
  SimpleGrid,
  Stack,
  Text,
  ThemeIcon,
  Title,
  useMantineTheme,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import {
  IconArrowRight,
  IconChartBar,
  IconComponents,
  IconForms,
  IconHome,
  IconListDetails,
  IconMessageChatbot,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { AppHeader } from "./app-header";
import classes from "./showcase-layout.module.css";

const examples = [
  { id: "forms", href: "/showcase/forms", icon: IconForms },
  { id: "dashboard", href: "/showcase/dashboard", icon: IconChartBar },
  { id: "list", href: "/showcase/list", icon: IconListDetails },
  {
    id: "conversation",
    href: "/showcase/conversation",
    icon: IconMessageChatbot,
  },
] as const;

const navigation = [
  { href: "/", label: "title", icon: IconHome },
  ...examples.map(({ id, href, icon }) => ({
    href,
    label: `${id}.title`,
    icon,
  })),
  { href: "/components", label: "components", icon: IconComponents },
];

export function ShowcaseLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const t = useTranslations("Showcase");
  const theme = useMantineTheme();
  const desktop = useMediaQuery(`(min-width: ${theme.breakpoints.sm})`);
  const [opened, { open, close }] = useDisclosure(false);
  const pages = navigation.slice(0, -1);
  const catalog = navigation[navigation.length - 1];

  function renderNavigation(onNavigate?: () => void) {
    const link = (item: (typeof navigation)[number]) => {
      const Icon = item.icon;
      return (
        <NavLink
          key={item.href}
          component={Link}
          href={item.href}
          label={t(item.label)}
          leftSection={<Icon size={18} aria-hidden />}
          active={pathname === item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          onNavigate={onNavigate}
        />
      );
    };

    return (
      <Stack gap={4}>
        {pages.map(link)}
        {catalog && (
          <>
            <Divider my={4} />
            {link(catalog)}
          </>
        )}
      </Stack>
    );
  }

  return (
    <AppShell
      header={{ height: 48 }}
      navbar={{ width: 240, breakpoint: "sm", collapsed: { mobile: true } }}
      padding="md"
    >
      <AppShell.Header>
        <AppHeader
          leading={
            <Burger
              hiddenFrom="sm"
              opened={opened && !desktop}
              onClick={open}
              aria-label={t("openNavigation")}
              aria-expanded={opened && !desktop}
              aria-haspopup="dialog"
            />
          }
        />
      </AppShell.Header>
      <AppShell.Navbar p="sm" visibleFrom="sm" aria-label={t("navigation")}>
        <AppShell.Section grow component={ScrollArea}>
          {renderNavigation()}
        </AppShell.Section>
      </AppShell.Navbar>
      <AppShell.Main id="main-content" tabIndex={-1}>
        {pathname !== "/components" && (
          <Text size="xs" c="dimmed" px="md" pb="xs">
            {t("demoNote")}
          </Text>
        )}
        <Container size="lg" px={0}>
          {children}
        </Container>
      </AppShell.Main>
      <Drawer
        opened={opened && !desktop}
        onClose={close}
        title={t("navigation")}
        size={280}
        closeButtonProps={{ "aria-label": t("closeNavigation") }}
      >
        <nav aria-label={t("navigation")}>{renderNavigation(close)}</nav>
      </Drawer>
    </AppShell>
  );
}

export function ShowcaseIndex() {
  const t = useTranslations("Showcase");

  return (
    <Stack gap="lg">
      <Title order={1}>{t("title")}</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }}>
        {examples.map(({ id, href, icon: Icon }) => (
          <Paper
            key={id}
            component={Link}
            href={href}
            p="md"
            className={classes.example}
            aria-label={t("openExample", { title: t(`${id}.title`) })}
          >
            <Group align="flex-start" wrap="nowrap" gap="sm">
              <ThemeIcon>
                <Icon size={18} aria-hidden />
              </ThemeIcon>
              <Stack gap={4} style={{ flex: 1, minWidth: 0 }}>
                <Group justify="space-between" wrap="nowrap" gap="xs">
                  <Title order={2} size="h4">
                    {t(`${id}.title`)}
                  </Title>
                  <IconArrowRight
                    size={16}
                    aria-hidden
                    style={{ flexShrink: 0 }}
                  />
                </Group>
                <Text c="dimmed" size="sm">
                  {t(`examples.${id}`)}
                </Text>
              </Stack>
            </Group>
          </Paper>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
