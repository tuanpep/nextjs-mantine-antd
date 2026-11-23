"use client";

import {
  ActionIcon,
  Button,
  Group,
  Paper,
  ScrollArea,
  Stack,
  Text,
  Textarea,
  Title,
} from "@mantine/core";
import { IconArrowUp, IconPlus } from "@tabler/icons-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type SubmitEvent } from "react";

import { projectSettings } from "@/modules/ui/data/showcase-data";

const promptIds = ["summary", "risks", "checklist"] as const;
const transcriptHeight = "clamp(280px, 52dvh, 560px)";
type Reply = (typeof promptIds)[number] | "fallback";

export function ShowcaseConversation() {
  const t = useTranslations("Showcase.conversation");
  const [draft, setDraft] = useState("");
  const [turns, setTurns] = useState<{ prompt: string; reply: Reply }[]>([]);
  const composer = useRef<HTMLTextAreaElement>(null);
  const viewport = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewport.current)
      viewport.current.scrollTop = viewport.current.scrollHeight;
  }, [turns.length]);

  function send(event: SubmitEvent) {
    event.preventDefault();
    const prompt = draft.trim();
    if (!prompt) return;

    const reply = promptIds.find(
      (id) => t(`prompts.${id}`).toLowerCase() === prompt.toLowerCase(),
    );
    setTurns((previous) => [
      ...previous,
      { prompt, reply: reply ?? "fallback" },
    ]);
    setDraft("");
    composer.current?.focus();
  }

  return (
    <Stack gap="md" maw={720} w="100%" mx="auto">
      <Group justify="space-between" align="flex-start">
        <Stack gap={4}>
          <Title order={1}>{t("title")}</Title>
          <Text size="sm" c="dimmed">
            {projectSettings.id} · {projectSettings.name}
          </Text>
        </Stack>
        <Button
          variant="default"
          leftSection={<IconPlus size={16} aria-hidden />}
          disabled={turns.length === 0 && !draft}
          onClick={() => {
            setTurns([]);
            setDraft("");
            composer.current?.focus();
          }}
        >
          {t("reset")}
        </Button>
      </Group>
      <Paper>
        <ScrollArea h={transcriptHeight} viewportRef={viewport}>
          <Stack
            p="md"
            gap="lg"
            role="log"
            aria-label={t("transcript")}
            mih={transcriptHeight}
            justify={turns.length === 0 ? "center" : "flex-start"}
          >
            {turns.length === 0 ? (
              <Stack align="center" ta="center" gap="xs">
                <Title order={2} size="h3">
                  {t("welcome")}
                </Title>
                <Text size="sm" c="dimmed" maw={420}>
                  {t("intro")}
                </Text>
              </Stack>
            ) : (
              <Message name={t("assistant")}>{t("intro")}</Message>
            )}
            {turns.map(({ prompt, reply }, index) => (
              <Stack key={index} gap="lg">
                <Message name={t("you")} fromUser>
                  {prompt}
                </Message>
                <Message name={t("assistant")}>{t(`replies.${reply}`)}</Message>
              </Stack>
            ))}
          </Stack>
        </ScrollArea>

        <Stack component="form" onSubmit={send} p="md" gap="sm">
          {turns.length === 0 && (
            <Group gap="xs" aria-label={t("suggestions")} role="group">
              {promptIds.map((id) => (
                <Button
                  key={id}
                  variant="default"
                  size="compact-sm"
                  onClick={() => {
                    setDraft(t(`prompts.${id}`));
                    composer.current?.focus();
                  }}
                >
                  {t(`prompts.${id}`)}
                </Button>
              ))}
            </Group>
          )}
          <Textarea
            ref={composer}
            aria-label={t("message")}
            placeholder={t("message")}
            value={draft}
            maxLength={2000}
            autosize
            minRows={2}
            maxRows={5}
            onChange={(event) => setDraft(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (
                event.key !== "Enter" ||
                event.shiftKey ||
                event.nativeEvent.isComposing
              )
                return;
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }}
          />
          <Group justify="space-between" align="center" wrap="nowrap" gap="sm">
            <Text size="xs" c="dimmed" style={{ minWidth: 0 }}>
              {t("scripted")}
            </Text>
            <ActionIcon
              type="submit"
              variant="filled"
              size="lg"
              aria-label={t("send")}
              disabled={!draft.trim()}
              style={{ flexShrink: 0 }}
            >
              <IconArrowUp size={18} aria-hidden />
            </ActionIcon>
          </Group>
        </Stack>
      </Paper>
    </Stack>
  );
}

function Message({
  name,
  fromUser = false,
  children,
}: {
  name: string;
  fromUser?: boolean;
  children: string;
}) {
  return (
    <Stack
      gap={4}
      maw="85%"
      style={{ alignSelf: fromUser ? "flex-end" : "flex-start" }}
    >
      <Text size="xs" c="dimmed" ta={fromUser ? "right" : "left"}>
        {name}
      </Text>
      <Text
        size="sm"
        px="sm"
        py={8}
        bg={fromUser ? "blue.0" : "gray.0"}
        style={{
          borderRadius: fromUser
            ? "var(--mantine-radius-lg) var(--mantine-radius-lg) var(--mantine-radius-xs) var(--mantine-radius-lg)"
            : "var(--mantine-radius-lg) var(--mantine-radius-lg) var(--mantine-radius-lg) var(--mantine-radius-xs)",
          overflowWrap: "anywhere",
          whiteSpace: "pre-wrap",
        }}
      >
        {children}
      </Text>
    </Stack>
  );
}
