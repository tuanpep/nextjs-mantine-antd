"use client";

import {
  Alert,
  Anchor,
  Breadcrumbs,
  Button,
  Card,
  Checkbox,
  DataList,
  EmptyState,
  FileInput,
  Group,
  Radio,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Stepper,
  Text,
  TextInput,
} from "@mantine/core";
import { IconFileUpload, IconRocket } from "@tabler/icons-react";
import { useFormatter, useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import {
  countDatasetRows,
  type DatasetSource,
  defaultEvaluationName,
  type EvaluationMetric,
  evaluationMetrics,
  evaluationSchema,
  MAX_DATASET_BYTES,
  sampleDatasets,
} from "../lib/state";

type Upload = { name: string; rows: number };
type UploadError = "size" | "type" | "empty" | null;

const ACCEPTED = [".jsonl", ".csv"];

export function EvaluationWizard() {
  const t = useTranslations("Evaluations.wizard");
  const tMetrics = useTranslations("Evaluations.metrics");
  const format = useFormatter();
  const router = useRouter();
  const { deployments, addEvaluation } = usePortal();
  const targets = deployments.filter(
    (deployment) => deployment.status === "succeeded",
  );

  const [step, setStep] = useState(0);
  const [deploymentId, setDeploymentId] = useState(targets[0]?.id ?? "");
  const [source, setSource] = useState<DatasetSource>("sample");
  const [sampleId, setSampleId] = useState(sampleDatasets[0]?.id ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [upload, setUpload] = useState<Upload | null>(null);
  const [uploadError, setUploadError] = useState<UploadError>(null);
  const [metrics, setMetrics] = useState<EvaluationMetric[]>([
    "groundedness",
    "relevance",
    "coherence",
  ]);
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);

  const target = targets.find((item) => item.id === deploymentId);
  const sample = sampleDatasets.find((item) => item.id === sampleId);
  const dataset =
    source === "sample"
      ? sample && { name: sample.name, rows: sample.rows }
      : upload;
  const runName =
    nameTouched || !target
      ? name
      : defaultEvaluationName(target.name, new Date());

  const parsed = evaluationSchema.safeParse({
    name: runName,
    deploymentId,
    datasetName: dataset?.name ?? "",
    rows: dataset?.rows ?? 0,
    metrics,
  });
  const issues = new Set(
    parsed.success ? [] : parsed.error.issues.map((issue) => issue.message),
  );
  const stepValid = [
    !issues.has("target"),
    !issues.has("dataset"),
    !issues.has("metrics") && !issues.has("name"),
    parsed.success,
  ];

  async function selectFile(next: File | null) {
    setFile(next);
    setUpload(null);
    setUploadError(null);
    if (!next) return;
    const lower = next.name.toLowerCase();
    if (!ACCEPTED.some((extension) => lower.endsWith(extension))) {
      setUploadError("type");
      return;
    }
    if (next.size > MAX_DATASET_BYTES) {
      setUploadError("size");
      return;
    }
    const rows = countDatasetRows(await next.text(), next.name);
    if (rows === 0) {
      setUploadError("empty");
      return;
    }
    setUpload({ name: next.name, rows });
  }

  function submit() {
    if (!parsed.success) return;
    const evaluation = addEvaluation(parsed.data);
    router.push(`/evaluations/${evaluation.id}`);
  }

  const header = (
    <PageHeader
      breadcrumbs={
        <Breadcrumbs>
          <Anchor component={Link} href="/evaluations" size="sm">
            {t("evaluations")}
          </Anchor>
          <Text size="sm">{t("title")}</Text>
        </Breadcrumbs>
      }
      title={t("title")}
    />
  );

  if (targets.length === 0) {
    return (
      <Stack gap="md">
        {header}
        <EmptyState
          icon={<IconRocket size={24} aria-hidden />}
          title={t("noTargets")}
          py="xl"
        >
          <EmptyState.Actions>
            <Button
              component={Link}
              href="/deployments?deploy="
              variant="filled"
            >
              {t("deployModel")}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </Stack>
    );
  }

  return (
    <Stack gap="lg">
      {header}

      <Card padding="lg">
        <Stepper
          active={step}
          onStepClick={setStep}
          allowNextStepsSelect={false}
          size="sm"
        >
          <Stepper.Step label={t("steps.target")}>
            <Radio.Group
              label={t("targetLabel")}
              value={deploymentId}
              onChange={setDeploymentId}
              mt="md"
            >
              <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="sm" mt="xs">
                {targets.map((item) => (
                  <Radio.Card key={item.id} value={item.id} p="sm" radius="md">
                    <Group wrap="nowrap" align="start" gap="sm">
                      <Radio.Indicator mt={2} />
                      <div>
                        <Text size="sm" fw={600}>
                          {item.name}
                        </Text>
                        <Text size="xs" c="dimmed">
                          {item.modelName} · {item.region}
                        </Text>
                      </div>
                    </Group>
                  </Radio.Card>
                ))}
              </SimpleGrid>
            </Radio.Group>
          </Stepper.Step>

          <Stepper.Step label={t("steps.dataset")}>
            <Stack gap="md" mt="md">
              <SegmentedControl
                aria-label={t("datasetSource")}
                value={source}
                onChange={(value) => setSource(value as DatasetSource)}
                data={[
                  { value: "sample", label: t("sources.sample") },
                  { value: "upload", label: t("sources.upload") },
                ]}
              />
              {source === "sample" ? (
                <Radio.Group
                  label={t("sampleLabel")}
                  value={sampleId}
                  onChange={setSampleId}
                >
                  <Stack gap="xs" mt="xs">
                    {sampleDatasets.map((item) => (
                      <Radio
                        key={item.id}
                        value={item.id}
                        label={item.name}
                        description={t("rows", { count: item.rows })}
                      />
                    ))}
                  </Stack>
                </Radio.Group>
              ) : (
                <FileInput
                  label={t("fileLabel")}
                  description={t("fileHint", {
                    size: format.number(MAX_DATASET_BYTES / 1024 / 1024),
                  })}
                  placeholder={t("filePlaceholder")}
                  accept={ACCEPTED.join(",")}
                  clearable
                  leftSection={<IconFileUpload size={16} aria-hidden />}
                  value={file}
                  onChange={(next) => void selectFile(next)}
                  error={uploadError ? t(`fileErrors.${uploadError}`) : null}
                  maw={480}
                />
              )}
              {source === "upload" && upload && (
                <Text size="sm" role="status">
                  {t("fileRows", { name: upload.name, count: upload.rows })}
                </Text>
              )}
            </Stack>
          </Stepper.Step>

          <Stepper.Step label={t("steps.metrics")}>
            <Stack gap="md" mt="md">
              <Checkbox.Group
                label={t("metricsLabel")}
                value={metrics}
                onChange={(value) => setMetrics(value as EvaluationMetric[])}
                error={issues.has("metrics") ? t("metricsError") : null}
              >
                <SimpleGrid
                  cols={{ base: 1, sm: 2, lg: 3 }}
                  spacing="sm"
                  mt="xs"
                >
                  {evaluationMetrics.map((metric) => (
                    <Checkbox.Card
                      key={metric}
                      value={metric}
                      p="sm"
                      radius="md"
                    >
                      <Group wrap="nowrap" align="start" gap="sm">
                        <Checkbox.Indicator mt={2} />
                        <div>
                          <Text size="sm" fw={600}>
                            {tMetrics(`${metric}.title`)}
                          </Text>
                          <Text size="xs" c="dimmed">
                            {tMetrics(`${metric}.body`)}
                          </Text>
                        </div>
                      </Group>
                    </Checkbox.Card>
                  ))}
                </SimpleGrid>
              </Checkbox.Group>
              <TextInput
                label={t("nameLabel")}
                value={runName}
                onChange={(event) => {
                  setNameTouched(true);
                  setName(event.currentTarget.value);
                }}
                error={issues.has("name") ? t("nameError") : null}
                maw={480}
                withAsterisk
              />
            </Stack>
          </Stepper.Step>

          <Stepper.Step label={t("steps.review")}>
            <Stack gap="md" mt="md" maw={640}>
              <DataList>
                <DataList.Item>
                  <DataList.ItemLabel>{t("nameLabel")}</DataList.ItemLabel>
                  <DataList.ItemValue>{runName}</DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{t("steps.target")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {target ? `${target.name} (${target.modelName})` : "—"}
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{t("steps.dataset")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {dataset
                      ? `${dataset.name} · ${t("rows", { count: dataset.rows })}`
                      : "—"}
                  </DataList.ItemValue>
                </DataList.Item>
                <DataList.Item>
                  <DataList.ItemLabel>{t("steps.metrics")}</DataList.ItemLabel>
                  <DataList.ItemValue>
                    {format.list(
                      metrics.map((metric) => tMetrics(`${metric}.title`)),
                    )}
                  </DataList.ItemValue>
                </DataList.Item>
              </DataList>
              <Alert color="blue">
                <Text size="sm">{t("simulated")}</Text>
              </Alert>
            </Stack>
          </Stepper.Step>
        </Stepper>

        <Group justify="space-between" mt="xl">
          <Button
            variant="default"
            onClick={() => setStep((current) => current - 1)}
            disabled={step === 0}
          >
            {t("back")}
          </Button>
          {step < 3 ? (
            <Button
              variant="filled"
              onClick={() => setStep((current) => current + 1)}
              disabled={!stepValid[step]}
            >
              {t("next")}
            </Button>
          ) : (
            <Button
              variant="filled"
              onClick={submit}
              disabled={!parsed.success}
            >
              {t("submit")}
            </Button>
          )}
        </Group>
      </Card>
    </Stack>
  );
}
