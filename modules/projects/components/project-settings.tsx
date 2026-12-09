"use client";

import { Stack, Tabs } from "@mantine/core";
import {
  IconPlugConnected,
  IconSettings,
  IconUsers,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useQueryStates } from "nuqs";

import { PageHeader } from "@/modules/ui/components/page-header";

import { settingsSearchParams, settingsTabs } from "../lib/search-params";
import { ConnectionSettings } from "./connection-settings";
import { GeneralSettings } from "./general-settings";
import { MemberSettings } from "./member-settings";

const icons = {
  general: IconSettings,
  members: IconUsers,
  connections: IconPlugConnected,
};

export function ProjectSettings() {
  const t = useTranslations("Settings");
  const [{ tab }, setParams] = useQueryStates(settingsSearchParams);

  return (
    <Stack gap="md">
      <PageHeader title={t("title")} />
      <Tabs
        value={tab}
        onChange={(value) =>
          void setParams({
            tab: settingsTabs.find((item) => item === value) ?? null,
          })
        }
        keepMounted={false}
      >
        <Tabs.List>
          {settingsTabs.map((item) => {
            const Icon = icons[item];
            return (
              <Tabs.Tab
                key={item}
                value={item}
                leftSection={<Icon size={16} aria-hidden />}
              >
                {t(`tabs.${item}`)}
              </Tabs.Tab>
            );
          })}
        </Tabs.List>
        <Tabs.Panel value="general" pt="lg">
          <GeneralSettings />
        </Tabs.Panel>
        <Tabs.Panel value="members" pt="lg">
          <MemberSettings />
        </Tabs.Panel>
        <Tabs.Panel value="connections" pt="lg">
          <ConnectionSettings />
        </Tabs.Panel>
      </Tabs>
    </Stack>
  );
}
