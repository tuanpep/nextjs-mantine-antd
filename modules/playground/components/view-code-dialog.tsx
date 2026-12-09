"use client";

import {
  Button,
  Code,
  CopyButton,
  Group,
  Modal,
  Stack,
  Tabs,
  Text,
} from "@mantine/core";
import { IconCheck, IconCopy } from "@tabler/icons-react";
import { useTranslations } from "next-intl";

import {
  type ChatMessage,
  type ChatSettings,
  type CodeLanguage,
  requestSnippet,
} from "../lib/simulate";

const languages: { value: CodeLanguage; label: string }[] = [
  { value: "curl", label: "cURL" },
  { value: "python", label: "Python" },
  { value: "javascript", label: "JavaScript" },
];

export function ViewCodeDialog({
  opened,
  onClose,
  endpoint,
  settings,
  messages,
}: {
  opened: boolean;
  onClose: () => void;
  endpoint: string;
  settings: ChatSettings;
  messages: readonly ChatMessage[];
}) {
  const t = useTranslations("Playground.code");

  return (
    <Modal opened={opened} onClose={onClose} title={t("title")} size="xl">
      <Tabs defaultValue="curl">
        <Tabs.List>
          {languages.map((language) => (
            <Tabs.Tab key={language.value} value={language.value}>
              {language.label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {languages.map((language) => {
          const snippet = requestSnippet(language.value, {
            endpoint,
            settings,
            messages,
          });
          return (
            <Tabs.Panel key={language.value} value={language.value} pt="md">
              <Stack gap="sm">
                <Code block mah={420} style={{ overflow: "auto" }}>
                  {snippet}
                </Code>
                <Group justify="space-between">
                  <Text size="xs" c="dimmed">
                    {t("keyHint")}
                  </Text>
                  <CopyButton value={snippet}>
                    {({ copied, copy }) => (
                      <Button
                        size="xs"
                        onClick={copy}
                        leftSection={
                          copied ? (
                            <IconCheck size={14} aria-hidden />
                          ) : (
                            <IconCopy size={14} aria-hidden />
                          )
                        }
                      >
                        {copied ? t("copied") : t("copy")}
                      </Button>
                    )}
                  </CopyButton>
                </Group>
              </Stack>
            </Tabs.Panel>
          );
        })}
      </Tabs>
    </Modal>
  );
}
