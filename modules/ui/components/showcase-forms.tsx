"use client";

import { useState } from "react";
import {
  Button,
  Checkbox,
  Divider,
  Group,
  Paper,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { useTranslations } from "next-intl";

import { projectSettings } from "@/modules/ui/data/showcase-data";

export function ShowcaseForms() {
  const t = useTranslations("Showcase.forms");
  const [preview, setPreview] = useState<{
    name: string;
    email: string;
    description: string;
    visibility: string;
    updates: boolean;
  }>();
  const form = useForm({
    initialValues: {
      name: projectSettings.name,
      email: projectSettings.email,
      visibility: projectSettings.visibility,
      description: projectSettings.description,
      updates: projectSettings.updates,
    },
    onValuesChange: () => setPreview(undefined),
    validate: {
      name: (value) => (value.trim() ? null : t("nameRequired")),
      email: (value) =>
        /^\S+@\S+\.\S+$/.test(value.trim()) ? null : t("emailInvalid"),
      visibility: (value) => (value ? null : t("visibilityRequired")),
    },
  });

  return (
    <Stack gap="lg" maw={560}>
      <Stack gap={4}>
        <Title order={1}>{t("title")}</Title>
        <Text size="sm" c="dimmed">
          {projectSettings.id} · {projectSettings.owner}
        </Text>
      </Stack>
      <form
        noValidate
        onSubmit={form.onSubmit((values) =>
          setPreview({
            ...values,
            name: values.name.trim(),
            email: values.email.trim(),
            description: values.description.trim(),
          }),
        )}
      >
        <Stack gap="lg">
          <Stack gap="sm">
            <Title order={2} size="h4">
              {t("projectDetails")}
            </Title>
            <TextInput
              label={t("name")}
              placeholder={t("namePlaceholder")}
              withAsterisk
              {...form.getInputProps("name")}
            />
            <TextInput
              label={t("email")}
              placeholder={t("emailPlaceholder")}
              type="email"
              withAsterisk
              {...form.getInputProps("email")}
            />
            <Textarea
              label={t("description")}
              placeholder={t("descriptionPlaceholder")}
              minRows={3}
              autosize
              {...form.getInputProps("description")}
            />
          </Stack>

          <Divider />

          <Stack gap="sm">
            <Title order={2} size="h4">
              {t("preferences")}
            </Title>
            <Select
              label={t("visibility")}
              placeholder={t("visibilityPlaceholder")}
              clearable
              clearButtonProps={{
                "aria-label": t("clearVisibility"),
                "aria-hidden": false,
              }}
              data={[
                { value: "team", label: t("visibilityTeam") },
                { value: "private", label: t("visibilityPrivate") },
              ]}
              withAsterisk
              {...form.getInputProps("visibility")}
            />
            <Checkbox
              label={t("updates")}
              {...form.getInputProps("updates", { type: "checkbox" })}
            />
          </Stack>

          {preview && (
            <Paper p="md" role="status">
              <Text fw={600}>{t("previewUpdated")}</Text>
              <Stack gap={2} mt="sm">
                <Text fw={600} style={{ overflowWrap: "anywhere" }}>
                  {preview.name}
                </Text>
                <Text size="sm" style={{ overflowWrap: "anywhere" }}>
                  {preview.email}
                </Text>
                {preview.description && (
                  <Text size="sm" style={{ overflowWrap: "anywhere" }}>
                    {preview.description}
                  </Text>
                )}
                <Text size="sm">
                  {t("visibility")}:{" "}
                  {preview.visibility === "team"
                    ? t("visibilityTeam")
                    : t("visibilityPrivate")}
                </Text>
                <Text size="sm">
                  {t("updates")}:{" "}
                  {preview.updates ? t("enabled") : t("disabled")}
                </Text>
              </Stack>
            </Paper>
          )}

          <Group justify="flex-end">
            <Button
              variant="default"
              type="button"
              onClick={() => {
                form.reset();
                setPreview(undefined);
              }}
            >
              {t("reset")}
            </Button>
            <Button variant="filled" type="submit">
              {t("submit")}
            </Button>
          </Group>
        </Stack>
      </form>
    </Stack>
  );
}
