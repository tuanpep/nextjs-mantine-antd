"use client";

import {
  Accordion,
  Alert,
  Avatar,
  Box,
  Button,
  Card,
  EmptyState,
  Grid,
  Group,
  Kbd,
  NumberInput,
  Paper,
  ScrollArea,
  Select,
  SimpleGrid,
  Slider,
  Stack,
  Switch,
  TagsInput,
  Text,
  Textarea,
  ThemeIcon,
  Title,
  UnstyledButton,
} from "@mantine/core";
import {
  IconCode,
  IconEraser,
  IconMessageChatbot,
  IconPlayerStop,
  IconRobot,
  IconSend,
} from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { parseAsString, useQueryState } from "nuqs";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

import { deploymentEndpoint } from "@/modules/deployments/lib/state";
import { usePortal } from "@/modules/portal/use-portal";
import { PageHeader } from "@/modules/ui/components/page-header";

import {
  type ChatMessage,
  type ChatSettings,
  estimateTokens,
  simulateReply,
} from "../lib/simulate";
import { ViewCodeDialog } from "./view-code-dialog";

/** Delay per streamed word, so replies read like a live completion. */
const STREAM_STEP_MS = 30;
const MAX_STOP_SEQUENCES = 4;
const starterKeys = ["refund", "summarize", "tone"] as const;

const defaultSettings: ChatSettings = {
  systemMessage:
    "You are a support assistant. Answer briefly and cite the help center when you can.",
  temperature: 0.7,
  maxTokens: 800,
  topP: 0.95,
  stop: [],
  stream: true,
};

function LabeledSlider({
  label,
  value,
  format,
  children,
}: {
  label: string;
  value: number;
  format?: (value: number) => string;
  children: (labelId: string) => ReactNode;
}) {
  const labelId = useId();
  return (
    <Box>
      <Group justify="space-between" mb={4}>
        <Text size="sm" id={labelId}>
          {label}
        </Text>
        <Text size="sm" c="dimmed">
          {format ? format(value) : value}
        </Text>
      </Group>
      {children(labelId)}
    </Box>
  );
}

export function Playground() {
  const t = useTranslations("Playground");
  const { deployments, models, markPlaygroundUsed } = usePortal();
  const chatTargets = deployments.filter((deployment) => {
    const model = models.find((item) => item.id === deployment.modelId);
    return (
      deployment.status === "succeeded" &&
      (model?.tasks.includes("chat") || model?.tasks.includes("reasoning"))
    );
  });

  const [selected, setSelected] = useQueryState(
    "deployment",
    parseAsString.withDefault(""),
  );
  const deployment =
    chatTargets.find((item) => item.id === selected) ?? chatTargets[0];

  const [settings, setSettings] = useState(defaultSettings);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [codeOpened, setCodeOpened] = useState(false);
  const timer = useRef<number | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const counter = useRef(0);

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearInterval(timer.current);
    },
    [],
  );

  useEffect(() => {
    viewport.current?.scrollTo({ top: viewport.current.scrollHeight });
  }, [messages]);

  function update<K extends keyof ChatSettings>(
    key: K,
    value: ChatSettings[K],
  ) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function nextId() {
    counter.current += 1;
    return `m${counter.current}`;
  }

  function stop() {
    if (timer.current !== null) window.clearInterval(timer.current);
    timer.current = null;
    setStreaming(false);
  }

  function send(text = draft) {
    const prompt = text.trim();
    if (!prompt || !deployment || streaming) return;

    markPlaygroundUsed();
    const reply = simulateReply(prompt, settings, deployment.modelName);
    const assistantId = nextId();
    setMessages((current) => [
      ...current,
      { id: nextId(), role: "user", content: prompt },
      {
        id: assistantId,
        role: "assistant",
        content: settings.stream ? "" : reply,
      },
    ]);
    setDraft("");
    if (!settings.stream) return;

    const words = reply.split(/(\s+)/);
    setStreaming(true);
    let index = 0;
    timer.current = window.setInterval(() => {
      index += 2;
      const content = words.slice(0, index).join("");
      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId ? { ...message, content } : message,
        ),
      );
      if (index >= words.length) stop();
    }, STREAM_STEP_MS);
  }

  function clearChat() {
    stop();
    setMessages([]);
  }

  if (!deployment) {
    return (
      <Stack gap="md">
        <PageHeader title={t("title")} />
        <EmptyState
          icon={<IconMessageChatbot size={24} aria-hidden />}
          title={t("noDeployments")}
          py="xl"
        >
          <EmptyState.Actions>
            <Button
              variant="filled"
              component={Link}
              href="/deployments?deploy="
            >
              {t("deployModel")}
            </Button>
          </EmptyState.Actions>
        </EmptyState>
      </Stack>
    );
  }

  const usedTokens = messages.reduce(
    (sum, message) => sum + estimateTokens(message.content),
    estimateTokens(settings.systemMessage),
  );

  return (
    <Stack gap="md">
      <PageHeader
        title={t("title")}
        actions={
          <>
            <Select
              aria-label={t("deployment")}
              w={{ base: "100%", xs: 260 }}
              allowDeselect={false}
              value={deployment.id}
              onChange={(value) => {
                clearChat();
                void setSelected(value);
              }}
              data={chatTargets.map((item) => ({
                value: item.id,
                label: `${item.name} (${item.modelName})`,
              }))}
            />
            <Button
              leftSection={<IconCode size={16} aria-hidden />}
              onClick={() => setCodeOpened(true)}
            >
              {t("viewCode")}
            </Button>
          </>
        }
      />

      <Grid gap="md">
        <Grid.Col span={{ base: 12, md: 4 }}>
          <Card padding={0}>
            <Accordion
              multiple
              variant="default"
              defaultValue={["instructions", "parameters"]}
              chevronPosition="right"
            >
              <Accordion.Item value="instructions">
                <Accordion.Control>
                  <Text fw={600} size="sm">
                    {t("instructions")}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Textarea
                    aria-label={t("systemMessage")}
                    autosize
                    minRows={4}
                    maxRows={10}
                    value={settings.systemMessage}
                    onChange={(event) =>
                      update("systemMessage", event.currentTarget.value)
                    }
                  />
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="parameters">
                <Accordion.Control>
                  <Text fw={600} size="sm">
                    {t("parameters")}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Stack gap="md">
                    <LabeledSlider
                      label={t("temperature")}
                      value={settings.temperature}
                      format={(value) => value.toFixed(1)}
                    >
                      {(labelId) => (
                        <Slider
                          aria-labelledby={labelId}
                          min={0}
                          max={2}
                          step={0.1}
                          label={null}
                          value={settings.temperature}
                          onChange={(value) => update("temperature", value)}
                        />
                      )}
                    </LabeledSlider>
                    <NumberInput
                      label={t("maxTokens")}
                      min={16}
                      max={4096}
                      step={16}
                      value={settings.maxTokens}
                      onChange={(value) =>
                        update(
                          "maxTokens",
                          typeof value === "number" ? value : 16,
                        )
                      }
                    />
                    <Switch
                      label={t("stream")}
                      checked={settings.stream}
                      onChange={(event) =>
                        update("stream", event.currentTarget.checked)
                      }
                    />
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
              <Accordion.Item value="advanced">
                <Accordion.Control>
                  <Text fw={600} size="sm">
                    {t("advanced")}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Stack gap="md">
                    <LabeledSlider
                      label={t("topP")}
                      value={settings.topP}
                      format={(value) => value.toFixed(2)}
                    >
                      {(labelId) => (
                        <Slider
                          aria-labelledby={labelId}
                          min={0}
                          max={1}
                          step={0.05}
                          label={null}
                          value={settings.topP}
                          onChange={(value) => update("topP", value)}
                        />
                      )}
                    </LabeledSlider>
                    <TagsInput
                      label={t("stopSequences")}
                      description={t("stopHint", { max: MAX_STOP_SEQUENCES })}
                      maxTags={MAX_STOP_SEQUENCES}
                      clearable
                      value={[...settings.stop]}
                      onChange={(value) => update("stop", value)}
                    />
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion>
          </Card>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 8 }}>
          <Card padding={0}>
            <Group justify="space-between" px="md" py="sm">
              <Title order={2}>{t("chat")}</Title>
              <Group gap="sm">
                <Text size="xs" c="dimmed">
                  {t("tokenCount", { count: usedTokens })}
                </Text>
                <Button
                  variant="subtle"
                  color="gray"
                  size="xs"
                  leftSection={<IconEraser size={14} aria-hidden />}
                  onClick={clearChat}
                  disabled={messages.length === 0}
                >
                  {t("clear")}
                </Button>
              </Group>
            </Group>
            <Alert color="blue" radius={0} py={6} px="md">
              <Text size="xs">{t("simulated")}</Text>
            </Alert>
            <ScrollArea h={440} viewportRef={viewport}>
              <Stack
                gap="md"
                p="md"
                role="log"
                aria-live="polite"
                aria-label={t("transcript")}
              >
                {messages.length === 0 ? (
                  <EmptyState
                    icon={<IconRobot size={24} aria-hidden />}
                    title={t("emptyChat")}
                    py="lg"
                  >
                    <SimpleGrid
                      cols={{ base: 1, sm: 3 }}
                      spacing="sm"
                      mt="sm"
                      w="100%"
                    >
                      {starterKeys.map((key) => (
                        <UnstyledButton
                          key={key}
                          onClick={() => send(t(`starters.${key}`))}
                        >
                          <Paper p="sm" h="100%" className="starter-card">
                            <Text size="sm">{t(`starters.${key}`)}</Text>
                          </Paper>
                        </UnstyledButton>
                      ))}
                    </SimpleGrid>
                  </EmptyState>
                ) : (
                  messages.map((message) => {
                    const user = message.role === "user";
                    return (
                      <Group
                        key={message.id}
                        align="start"
                        gap="sm"
                        wrap="nowrap"
                        style={{ flexDirection: user ? "row-reverse" : "row" }}
                      >
                        {user ? (
                          <Avatar name="You" color="initials" size={28} />
                        ) : (
                          <ThemeIcon size={28} radius="xl" variant="light">
                            <IconRobot size={16} aria-hidden />
                          </ThemeIcon>
                        )}
                        <Paper
                          p="sm"
                          maw="80%"
                          withBorder={false}
                          bg={
                            user
                              ? "var(--mantine-color-blue-light)"
                              : "var(--antd-color-bg-layout)"
                          }
                        >
                          <Text size="xs" c="dimmed" mb={2}>
                            {t(`roles.${message.role}`)}
                          </Text>
                          <Text size="sm" style={{ whiteSpace: "pre-wrap" }}>
                            {message.content || "…"}
                          </Text>
                        </Paper>
                      </Group>
                    );
                  })
                )}
              </Stack>
            </ScrollArea>
            <Box
              component="form"
              p="md"
              style={{
                borderTop: "1px solid var(--antd-color-border-secondary)",
              }}
              onSubmit={(event) => {
                event.preventDefault();
                send();
              }}
            >
              <Group gap="xs" align="end" wrap="nowrap">
                <Textarea
                  aria-label={t("message")}
                  placeholder={t("messagePlaceholder")}
                  autosize
                  minRows={1}
                  maxRows={6}
                  style={{ flex: 1 }}
                  value={draft}
                  onChange={(event) => setDraft(event.currentTarget.value)}
                  onKeyDown={(event) => {
                    if (
                      event.key === "Enter" &&
                      !event.shiftKey &&
                      !event.nativeEvent.isComposing
                    ) {
                      event.preventDefault();
                      send();
                    }
                  }}
                />
                {streaming ? (
                  <Button
                    leftSection={<IconPlayerStop size={16} aria-hidden />}
                    onClick={stop}
                  >
                    {t("stop")}
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    variant="filled"
                    disabled={!draft.trim()}
                    leftSection={<IconSend size={16} aria-hidden />}
                  >
                    {t("send")}
                  </Button>
                )}
              </Group>
              <Text size="xs" c="dimmed" mt={6}>
                {t.rich("shortcuts", {
                  key: (chunks) => <Kbd size="xs">{chunks}</Kbd>,
                })}
              </Text>
            </Box>
          </Card>
        </Grid.Col>
      </Grid>

      <ViewCodeDialog
        opened={codeOpened}
        onClose={() => setCodeOpened(false)}
        endpoint={deploymentEndpoint(deployment)}
        settings={settings}
        messages={messages}
      />
    </Stack>
  );
}
