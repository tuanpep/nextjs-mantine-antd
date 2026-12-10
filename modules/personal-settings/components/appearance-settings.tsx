"use client";

import {
  Card,
  Input,
  SegmentedControl,
  Stack,
  Switch,
  Text,
  Title,
  useMantineColorScheme,
  type MantineColorScheme,
} from "@mantine/core";
import { useMounted } from "@mantine/hooks";
import { useTranslations } from "next-intl";
import {
  useId,
  useOptimistic,
  useState,
  useTransition,
  type ReactNode,
} from "react";

import { setDensity, setMotion } from "@/lib/appearance/actions";
import {
  densities,
  type Appearance,
  type Density,
} from "@/lib/appearance/config";
import { localeLabels, locales } from "@/lib/i18n/config";
import { useSetLocale } from "@/lib/i18n/use-set-locale";

const colorSchemes = ["light", "dark", "auto"] as const;

/** A labelled segmented choice; the label names the radio group. */
function ChoiceField({
  label,
  children,
}: {
  label: string;
  children: (labelId: string) => ReactNode;
}) {
  const labelId = useId();
  return (
    <Input.Wrapper
      label={label}
      labelElement="div"
      labelProps={{ id: labelId }}
    >
      {children(labelId)}
    </Input.Wrapper>
  );
}

/** Saves a cookie-backed setting and shows the new value straight away. */
function useSavedSetting<T>(saved: T, save: (value: T) => Promise<void>) {
  const [value, setOptimistic] = useOptimistic(saved);
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  const change = (next: T) => {
    setFailed(false);
    startTransition(async () => {
      setOptimistic(next);
      try {
        await save(next);
      } catch {
        setFailed(true);
      }
    });
  };

  return { value, pending, failed, change };
}

export function AppearanceSettings({ density, motion }: Appearance) {
  const t = useTranslations("PersonalSettings.appearance");
  const tApp = useTranslations("App");
  const mounted = useMounted();
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const language = useSetLocale();
  const densitySetting = useSavedSetting<Density>(density, setDensity);
  const reduceMotion = useSavedSetting(motion === "reduce", (reduce) =>
    setMotion(reduce ? "reduce" : "system"),
  );
  const saveFailed = densitySetting.failed || reduceMotion.failed;

  return (
    <Card padding="md" maw={640}>
      <Stack gap="md">
        <Title order={2}>{t("title")}</Title>

        <ChoiceField label={t("colorScheme")}>
          {(labelId) => (
            <SegmentedControl
              role="radiogroup"
              aria-labelledby={labelId}
              // The saved scheme is read from storage after hydration.
              disabled={!mounted}
              value={mounted ? colorScheme : "light"}
              onChange={(value) => setColorScheme(value as MantineColorScheme)}
              data={colorSchemes.map((value) => ({
                value,
                label: t(`colorSchemes.${value}`),
              }))}
            />
          )}
        </ChoiceField>

        <ChoiceField label={t("density")}>
          {(labelId) => (
            <SegmentedControl
              role="radiogroup"
              aria-labelledby={labelId}
              value={densitySetting.value}
              onChange={(value) =>
                densitySetting.change(
                  densities.find((item) => item === value) ?? density,
                )
              }
              data={densities.map((value) => ({
                value,
                label: t(`densities.${value}`),
              }))}
            />
          )}
        </ChoiceField>

        <Switch
          label={t("reduceMotion")}
          description={t("reduceMotionHint")}
          checked={reduceMotion.value}
          onChange={(event) => reduceMotion.change(event.currentTarget.checked)}
        />

        <ChoiceField label={tApp("language")}>
          {(labelId) => (
            <SegmentedControl
              role="radiogroup"
              aria-labelledby={labelId}
              disabled={language.pending}
              value={language.locale}
              onChange={language.change}
              data={locales.map((value) => ({
                value,
                label: localeLabels[value],
              }))}
            />
          )}
        </ChoiceField>

        {saveFailed && (
          <Text role="alert" c="red" size="sm">
            {t("saveError")}
          </Text>
        )}
        {language.failed && (
          <Text role="alert" c="red" size="sm">
            {tApp("languageError")}
          </Text>
        )}
      </Stack>
    </Card>
  );
}
