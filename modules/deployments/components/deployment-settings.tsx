"use client";

import {
  Button,
  Card,
  Group,
  NumberInput,
  Radio,
  Slider,
  Stack,
  Switch,
  Text,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { IconCheck } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";

import {
  type Deployment,
  type DeploymentSettings as Settings,
  deploymentSettingsSchema,
  REGION_QUOTA_K,
  TPM_MAX,
  TPM_MIN,
  versionUpgradePolicies,
} from "../lib/state";

const resolveSchema = schemaResolver(deploymentSettingsSchema, { sync: true });
const tpmMarks = [100, 250, 500, 750, 1000].map((value) => ({
  value,
  label: `${value}K`,
}));

export function DeploymentSettings({ deployment }: { deployment: Deployment }) {
  const t = useTranslations("Deployments.settings");
  const { updateDeployment } = usePortal();
  const [saved, setSaved] = useState(false);
  const rateLabelId = useId();

  const form = useForm<Settings>({
    mode: "controlled",
    initialValues: {
      tpmK: deployment.tpmK,
      dynamicQuota: deployment.dynamicQuota,
      versionUpgrade: deployment.versionUpgrade,
    },
    validate: (values) =>
      Object.fromEntries(
        Object.entries(resolveSchema(values)).map(([field, code]) => [
          field,
          code ? t("tpmError", { min: TPM_MIN, max: TPM_MAX }) : null,
        ]),
      ),
    onValuesChange: () => setSaved(false),
  });

  return (
    <form
      noValidate
      onSubmit={form.onSubmit((values) => {
        updateDeployment(deployment.id, values);
        form.resetDirty(values);
        setSaved(true);
      })}
    >
      <Stack gap="md" maw={720}>
        <Card padding="md">
          <Title order={3} mb="xs" id={rateLabelId}>
            {t("rateLimit")}
          </Title>
          <Group align="start" gap="lg" wrap="wrap">
            <Slider
              aria-labelledby={rateLabelId}
              min={TPM_MIN}
              max={TPM_MAX}
              step={10}
              marks={tpmMarks}
              label={(value) => `${value}K`}
              style={{ flex: "1 1 280px" }}
              mt="xs"
              mb="lg"
              value={form.values.tpmK}
              onChange={(value) => form.setFieldValue("tpmK", value)}
            />
            <NumberInput
              aria-label={t("rateLimitValue")}
              min={TPM_MIN}
              max={TPM_MAX}
              step={10}
              suffix="K TPM"
              w={140}
              {...form.getInputProps("tpmK")}
              onChange={(value) =>
                form.setFieldValue(
                  "tpmK",
                  typeof value === "number" ? value : 0,
                )
              }
            />
          </Group>
          <Text size="xs" c="dimmed">
            {t("quotaHint", {
              quota: REGION_QUOTA_K,
              region: deployment.region,
            })}
          </Text>
          <Switch
            mt="md"
            label={t("dynamicQuota")}
            description={t("dynamicQuotaHint")}
            {...form.getInputProps("dynamicQuota", { type: "checkbox" })}
          />
        </Card>

        <Card padding="md">
          <Radio.Group
            label={
              <Title order={3} component="span">
                {t("versionUpgrade")}
              </Title>
            }
            {...form.getInputProps("versionUpgrade")}
          >
            <Stack gap="xs" mt="sm">
              {versionUpgradePolicies.map((policy) => (
                <Radio.Card key={policy} value={policy} p="sm" radius="md">
                  <Group wrap="nowrap" align="start" gap="sm">
                    <Radio.Indicator mt={2} />
                    <div>
                      <Text size="sm" fw={600}>
                        {t(`policies.${policy}.title`)}
                      </Text>
                      <Text size="xs" c="dimmed">
                        {t(`policies.${policy}.body`)}
                      </Text>
                    </div>
                  </Group>
                </Radio.Card>
              ))}
            </Stack>
          </Radio.Group>
        </Card>

        <Group gap="sm">
          <Button type="submit" variant="filled" disabled={!form.isDirty()}>
            {t("save")}
          </Button>
          <Button
            variant="default"
            disabled={!form.isDirty()}
            onClick={() => form.reset()}
          >
            {t("discard")}
          </Button>
          {saved && (
            <Group gap={4} c="green" role="status">
              <IconCheck size={16} aria-hidden />
              <Text size="sm">{t("saved")}</Text>
            </Group>
          )}
        </Group>
      </Stack>
    </form>
  );
}
