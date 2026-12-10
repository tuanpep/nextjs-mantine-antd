"use client";

import {
  ActionIcon,
  AppShell,
  Avatar,
  Badge,
  Burger,
  Drawer,
  Group,
  Menu,
  NavLink,
  ScrollArea,
  Stack,
  Text,
  ThemeIcon,
  Tooltip,
  useMantineTheme,
} from "@mantine/core";
import { useDisclosure, useLocalStorage, useMediaQuery } from "@mantine/hooks";
import {
  type Icon,
  IconBox,
  IconChartBar,
  IconHome,
  IconLayoutSidebarLeftCollapse,
  IconLayoutSidebarLeftExpand,
  IconMessageChatbot,
  IconRefresh,
  IconRocket,
  IconSettings,
  IconSparkles,
  IconUserCog,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState, type ReactNode } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { AppHeader } from "@/modules/ui/components/app-header";
import { ConfirmDialog } from "@/modules/ui/components/confirm-dialog";

type NavigationItem = { href: string; label: string; icon: Icon };

const navigation: { group: string; items: NavigationItem[] }[] = [
  {
    group: "project",
    items: [{ href: "/", label: "overview", icon: IconHome }],
  },
  {
    group: "build",
    items: [
      { href: "/models", label: "models", icon: IconBox },
      { href: "/playground", label: "playground", icon: IconMessageChatbot },
    ],
  },
  {
    group: "assess",
    items: [{ href: "/evaluations", label: "evaluations", icon: IconChartBar }],
  },
  {
    group: "manage",
    items: [
      { href: "/deployments", label: "deployments", icon: IconRocket },
      { href: "/settings", label: "settings", icon: IconSettings },
    ],
  },
];

const NAV_WIDTH = 220;
const RAIL_WIDTH = 52;

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

function ConsoleNavigation({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  const t = useTranslations("Console.nav");

  return (
    <Stack gap="sm">
      {navigation.map(({ group, items }) => (
        <Stack key={group} gap={2}>
          {!collapsed && (
            <Text size="xs" c="dimmed" fw={600} px="xs">
              {t(group)}
            </Text>
          )}
          {items.map(({ href, label, icon: ItemIcon }) => {
            const active = isActive(pathname, href);
            const link = (
              <NavLink
                key={href}
                py={0}
                component={Link}
                href={href}
                label={collapsed ? undefined : t(label)}
                aria-label={collapsed ? t(label) : undefined}
                leftSection={<ItemIcon size={18} aria-hidden />}
                active={active}
                aria-current={active ? "page" : undefined}
                onNavigate={onNavigate}
              />
            );
            return collapsed ? (
              <Tooltip key={href} label={t(label)} position="right">
                {link}
              </Tooltip>
            ) : (
              link
            );
          })}
        </Stack>
      ))}
    </Stack>
  );
}

function AccountMenu() {
  const t = useTranslations("Console");
  const { reset, members } = usePortal();
  const [confirming, setConfirming] = useState(false);
  const me = members[0];

  return (
    <>
      <Menu position="bottom-end" width={220}>
        <Menu.Target>
          <ActionIcon
            variant="subtle"
            color="gray"
            size="lg"
            radius="xl"
            aria-label={t("account")}
          >
            <Avatar name={me?.name ?? "You"} color="initials" size={28} />
          </ActionIcon>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Label>{me?.email}</Menu.Label>
          <Menu.Item
            component={Link}
            href="/preferences"
            leftSection={<IconUserCog size={14} aria-hidden />}
          >
            {t("personalSettings")}
          </Menu.Item>
          <Menu.Item
            component={Link}
            href="/settings"
            leftSection={<IconSettings size={14} aria-hidden />}
          >
            {t("projectSettings")}
          </Menu.Item>
          <Menu.Divider />
          <Menu.Item
            color="red"
            leftSection={<IconRefresh size={14} aria-hidden />}
            onClick={() => setConfirming(true)}
          >
            {t("resetDemo")}
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
      <ConfirmDialog
        opened={confirming}
        title={t("resetTitle")}
        confirmLabel={t("resetConfirm")}
        cancelLabel={t("cancel")}
        onConfirm={reset}
        onClose={() => setConfirming(false)}
      >
        {t("resetBody")}
      </ConfirmDialog>
    </>
  );
}

export function ConsoleShell({ children }: { children: ReactNode }) {
  const t = useTranslations("Console");
  const { project } = usePortal();
  const theme = useMantineTheme();
  const desktop = useMediaQuery(`(min-width: ${theme.breakpoints.sm})`);
  const [opened, { open, close }] = useDisclosure(false);
  const [collapsed, setCollapsed] = useLocalStorage({
    key: "console-nav-collapsed",
    defaultValue: false,
    getInitialValueInEffect: true,
  });

  return (
    <AppShell
      header={{ height: 48 }}
      navbar={{
        width: collapsed ? RAIL_WIDTH : NAV_WIDTH,
        breakpoint: "sm",
        collapsed: { mobile: true },
      }}
      padding="lg"
    >
      <AppShell.Header>
        <AppHeader
          leading={
            <>
              <Burger
                hiddenFrom="sm"
                size="sm"
                opened={opened && !desktop}
                onClick={open}
                aria-label={t("openNavigation")}
                aria-expanded={opened && !desktop}
                aria-haspopup="dialog"
              />
              <ThemeIcon size={24} radius="md" variant="filled" aria-hidden>
                <IconSparkles size={14} />
              </ThemeIcon>
            </>
          }
          context={
            <Group gap="xs" wrap="nowrap" visibleFrom="xs">
              <Text c="dimmed" aria-hidden>
                /
              </Text>
              <Text size="sm" fw={600} truncate maw={220}>
                {project.name}
              </Text>
              <Tooltip label={t("demoNote")}>
                <Badge variant="light" color="orange" tabIndex={0}>
                  {t("demo")}
                </Badge>
              </Tooltip>
            </Group>
          }
          trailing={<AccountMenu />}
        />
      </AppShell.Header>
      <AppShell.Navbar
        p={collapsed ? 6 : "sm"}
        visibleFrom="sm"
        aria-label={t("navigation")}
      >
        <AppShell.Section grow component={ScrollArea}>
          <Suspense fallback={null}>
            <ConsoleNavigation collapsed={collapsed} />
          </Suspense>
        </AppShell.Section>
        <AppShell.Section pt="xs">
          <Tooltip
            label={collapsed ? t("expandNavigation") : t("collapseNavigation")}
            position="right"
          >
            <ActionIcon
              variant="subtle"
              color="gray"
              size="lg"
              onClick={() => setCollapsed((value) => !value)}
              aria-label={
                collapsed ? t("expandNavigation") : t("collapseNavigation")
              }
              aria-expanded={!collapsed}
            >
              {collapsed ? (
                <IconLayoutSidebarLeftExpand size={18} aria-hidden />
              ) : (
                <IconLayoutSidebarLeftCollapse size={18} aria-hidden />
              )}
            </ActionIcon>
          </Tooltip>
        </AppShell.Section>
      </AppShell.Navbar>
      <AppShell.Main id="main-content" tabIndex={-1}>
        {children}
      </AppShell.Main>
      <Drawer
        opened={opened && !desktop}
        onClose={close}
        title={project.name}
        size={260}
        closeButtonProps={{ "aria-label": t("closeNavigation") }}
      >
        <nav aria-label={t("navigation")}>
          <Suspense fallback={null}>
            <ConsoleNavigation onNavigate={close} />
          </Suspense>
        </nav>
      </Drawer>
    </AppShell>
  );
}
