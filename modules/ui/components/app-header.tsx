"use client";

import { Anchor, Group, NativeSelect, Text } from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { useState, useTransition, type ReactNode } from "react";

import { setLocale } from "@/lib/i18n/actions";

import classes from "./app-header.module.css";

export function AppHeader({
  leading,
  context,
  trailing,
}: {
  leading?: ReactNode;
  /** Shown after the app name, such as the current project. */
  context?: ReactNode;
  /** Controls after the language selector, such as the account menu. */
  trailing?: ReactNode;
}) {
  const t = useTranslations("App");
  const locale = useLocale();
  const [pending, startTransition] = useTransition();
  const [languageError, setLanguageError] = useState(false);
  const mounted = useMounted();

  return (
    <>
      <Anchor href="#main-content" size="sm" className={classes["skip-link"]}>
        {t("skipToContent")}
      </Anchor>
      <Group h="100%" px="md" justify="space-between" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          {leading}
          <Anchor component={Link} href="/" c="inherit" underline="never">
            <Text component="span" fw={600} size="md">
              {t("name")}
            </Text>
          </Anchor>
          {context}
        </Group>
        <Group gap="sm" wrap="nowrap">
          <NativeSelect
            aria-label={t("language")}
            value={locale}
            disabled={!mounted || pending}
            size="xs"
            w={110}
            data={[
              { value: "vi", label: "Tiếng Việt" },
              { value: "en", label: "English" },
            ]}
            onChange={(event) => {
              const nextLocale = event.currentTarget.value;
              setLanguageError(false);
              startTransition(async () => {
                try {
                  await setLocale(nextLocale);
                } catch {
                  setLanguageError(true);
                }
              });
            }}
          />
          {trailing}
        </Group>
      </Group>
      {languageError && (
        <Text role="alert" c="red" size="sm" px="md" pb="xs">
          {t("languageError")}
        </Text>
      )}
    </>
  );
}
