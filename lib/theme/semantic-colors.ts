import type { MantineColor, MantineTheme } from "@mantine/core";

import { ANTD_PRIMARY_SHADE, antdPalettes } from "./antd-tokens";

/**
 * On-surface semantic text (light background).
 * Seed chroma at palette index 5; warning and error one step darker for small type.
 */
const SEMANTIC_TEXT_HEX = {
  blue: antdPalettes.blue[ANTD_PRIMARY_SHADE],
  green: antdPalettes.green[ANTD_PRIMARY_SHADE],
  red: antdPalettes.red[6],
  orange: antdPalettes.orange[6],
  cyan: antdPalettes.cyan[6],
  gray: antdPalettes.gray[6],
} as const;

type SemanticTone = keyof typeof SEMANTIC_TEXT_HEX;

const SEMANTIC_TONES = new Set<string>(Object.keys(SEMANTIC_TEXT_HEX));

const SHADED_PALETTE = /^(blue|green|red|orange|cyan|gray)\.(\d+)$/;

export const semanticTextHex = (
  color: MantineColor | string,
  theme?: MantineTheme,
): string | undefined => {
  const key = String(color);
  if (SEMANTIC_TONES.has(key)) {
    return SEMANTIC_TEXT_HEX[key as SemanticTone];
  }
  const shaded = SHADED_PALETTE.exec(key);
  if (shaded && theme) {
    const palette = shaded[1] as SemanticTone;
    const index = Number(shaded[2]);
    return theme.colors[palette]?.[index];
  }
  if (key.startsWith("#")) {
    return key;
  }
  return undefined;
};

export const semanticTextStyle = (
  color: unknown,
  theme: MantineTheme,
): { root: { color: string } } | Record<string, never> => {
  if (typeof color !== "string") {
    return {};
  }
  const hex = semanticTextHex(color, theme);
  if (!hex) {
    return {};
  }
  return { root: { color: hex } };
};
