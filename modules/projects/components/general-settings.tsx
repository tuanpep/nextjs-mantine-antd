"use client";

import {
  Button,
  Card,
  Group,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { IconCheck } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { ConfirmDialog } from "@/modules/ui/components/confirm-dialog";

import {
  projectFixture,
  projectRegions,
  type ProjectSettings,
  projectSettingsSchema,
} from "../lib/project";

const resolveSchema = schemaResolver(projectSettingsSchema, { sync: true });
const DESCRIPTION_MAX = 280;

export function GeneralSettings() {
  const t = useTranslations("Settings.general");
  const tConsole = useTranslations("Console");
  const { project, updateProject, reset } = usePortal();
  const [saved, setSaved] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const form = useForm<ProjectSettings>({
    mode: "controlled",
    initialValues: project,
    validate: (values) =>
      Object.fromEntries(
        Object.entries(resolveSchema(values)).map(([field, code]) => [
          field,
          code ? t(`errors.${String(code)}`) : null,
        ]),
      ),
    onValuesChange: () => setSaved(false),
  });

  return (
    <Stack gap="lg" maw={640}>
      <form
        noValidate
        onSubmit={form.onSubmit((values) => {
          const next = {
            ...values,
            name: values.name.trim(),
            description: values.description.trim(),
          };
          updateProject(next);
          form.setValues(next);
          form.resetDirty(next);
          setSaved(true);
        })}
      >
        <Card padding="md">
          <Stack gap="md">
            <TextInput
              label={t("name")}
              withAsterisk
              {...form.getInputProps("name")}
            />
            <Textarea
              label={t("description")}
              autosize
              minRows={2}
              maxRows={5}
              maxLength={DESCRIPTION_MAX}
              description={t("characters", {
                count: form.values.description.length,
                max: DESCRIPTION_MAX,
              })}
              {...form.getInputProps("description")}
            />
            <Select
              label={t("region")}
              description={t("regionHint")}
              allowDeselect={false}
              data={projectRegions}
              {...form.getInputProps("defaultRegion")}
            />
            <Group gap="sm">
              <Button type="submit" variant="filled" disabled={!form.isDirty()}>
                {t("save")}
              </Button>
              {saved && (
                <Group gap={4} c="green" role="status">
                  <IconCheck size={16} aria-hidden />
                  <Text size="sm">{t("saved")}</Text>
                </Group>
              )}
            </Group>
          </Stack>
        </Card>
      </form>

      <Card
        padding="md"
        style={{ borderColor: "var(--mantine-color-red-filled)" }}
      >
        <Title order={2} c="red" mb={4}>
          {t("danger")}
        </Title>
        <Group justify="space-between" wrap="wrap" gap="sm">
          <div>
            <Text size="sm" fw={600}>
              {tConsole("resetDemo")}
            </Text>
            <Text size="xs" c="dimmed">
              {tConsole("resetBody")}
            </Text>
          </div>
          <Button color="red" onClick={() => setConfirming(true)}>
            {tConsole("resetDemo")}
          </Button>
        </Group>
      </Card>

      <ConfirmDialog
        opened={confirming}
        title={tConsole("resetTitle")}
        confirmLabel={tConsole("resetConfirm")}
        cancelLabel={tConsole("cancel")}
        onConfirm={() => {
          reset();
          form.setValues(projectFixture);
          form.resetDirty(projectFixture);
        }}
        onClose={() => setConfirming(false)}
      >
        {tConsole("resetBody")}
      </ConfirmDialog>
    </Stack>
  );
}
