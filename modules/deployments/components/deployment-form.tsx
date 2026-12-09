"use client";

import {
  Button,
  Group,
  Modal,
  NumberInput,
  SegmentedControl,
  Select,
  Stack,
  Text,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useTranslations } from "next-intl";

import { usePortal } from "@/modules/portal/use-portal";

import {
  type Deployment,
  type DeploymentInput,
  deploymentSchema,
  deploymentTypes,
  isNameTaken,
  TPM_MAX,
  TPM_MIN,
} from "../lib/state";

const resolveSchema = schemaResolver(deploymentSchema, { sync: true });

export function DeploymentForm({
  opened,
  initialModelId,
  onClose,
  onCreated,
}: {
  opened: boolean;
  initialModelId: string | null;
  onClose: () => void;
  onCreated: (deployment: Deployment) => void;
}) {
  const t = useTranslations("Deployments.form");
  const tTypes = useTranslations("Deployments.types");
  const { models, deployments, addDeployment } = usePortal();
  const initialModel = models.find((model) => model.id === initialModelId);

  const form = useForm<DeploymentInput>({
    mode: "controlled",
    initialValues: {
      name: initialModel ? initialModel.id : "",
      modelId: initialModel?.id ?? "",
      modelVersion: initialModel?.versions[0] ?? "",
      type: "global",
      region: initialModel?.regions[0] ?? "",
      tpmK: 50,
      contentFilter: "default",
    },
    validate: (values) => {
      const errors: Record<string, string> = {};
      for (const [field, code] of Object.entries(resolveSchema(values))) {
        if (!code) continue;
        const key = `errors.${String(code)}`;
        errors[field] = t.has(key) ? t(key) : t("errors.invalid");
      }
      if (!errors.name && isNameTaken(deployments, values.name)) {
        errors.name = t("errors.nameTaken");
      }
      return errors;
    },
  });

  const model = models.find((item) => item.id === form.values.modelId);

  return (
    <Modal opened={opened} onClose={onClose} title={t("title")} size={520}>
      <form
        noValidate
        onSubmit={form.onSubmit((values) => {
          onCreated(addDeployment(deploymentSchema.parse(values)));
        })}
      >
        <Stack gap="sm">
          <Select
            label={t("model")}
            placeholder={t("modelPlaceholder")}
            searchable
            data={models.map((item) => ({
              value: item.id,
              label: `${item.name} · ${item.provider}`,
            }))}
            withAsterisk
            {...form.getInputProps("modelId")}
            onChange={(value) => {
              const next = models.find((item) => item.id === value);
              form.setValues({
                modelId: value ?? "",
                modelVersion: next?.versions[0] ?? "",
                region: next?.regions[0] ?? "",
                name: form.values.name || (next?.id ?? ""),
              });
            }}
          />
          <TextInput
            label={t("name")}
            description={t("nameHint")}
            withAsterisk
            autoComplete="off"
            {...form.getInputProps("name")}
          />
          <Group grow align="start">
            <Select
              label={t("version")}
              data={model?.versions ?? []}
              disabled={!model}
              withAsterisk
              allowDeselect={false}
              {...form.getInputProps("modelVersion")}
            />
            <Select
              label={t("region")}
              data={model?.regions ?? []}
              disabled={!model}
              withAsterisk
              allowDeselect={false}
              {...form.getInputProps("region")}
            />
          </Group>
          <Stack gap={4}>
            <Text size="sm" fw={500} id="deployment-type-label">
              {t("type")}
            </Text>
            <SegmentedControl
              aria-labelledby="deployment-type-label"
              data={deploymentTypes.map((type) => ({
                value: type,
                label: tTypes(type),
              }))}
              {...form.getInputProps("type")}
            />
          </Stack>
          <NumberInput
            label={t("tpm")}
            description={t("tpmHint", { min: TPM_MIN, max: TPM_MAX })}
            min={TPM_MIN}
            max={TPM_MAX}
            step={10}
            suffix="K"
            withAsterisk
            {...form.getInputProps("tpmK")}
            onChange={(value) =>
              form.setFieldValue("tpmK", typeof value === "number" ? value : 0)
            }
          />
          <Select
            label={t("contentFilter")}
            data={[
              { value: "default", label: t("filters.default") },
              { value: "strict", label: t("filters.strict") },
            ]}
            allowDeselect={false}
            {...form.getInputProps("contentFilter")}
          />
          <Group justify="flex-end" gap="xs" mt="xs">
            <Button variant="default" onClick={onClose}>
              {t("cancel")}
            </Button>
            <Button type="submit" variant="filled">
              {t("submit")}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
