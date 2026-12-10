import { Stack } from "@mantine/core";
import { getTranslations } from "next-intl/server";

import type { Appearance } from "@/lib/appearance/config";
import { PageHeader } from "@/modules/ui/components/page-header";

import { AppearanceSettings } from "./appearance-settings";

export async function PersonalSettings({
  appearance,
}: {
  appearance: Appearance;
}) {
  const t = await getTranslations("PersonalSettings");

  return (
    <Stack gap="md">
      <PageHeader title={t("title")} />
      <AppearanceSettings {...appearance} />
    </Stack>
  );
}
