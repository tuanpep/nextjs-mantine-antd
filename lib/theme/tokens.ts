import { createTheme, type MantineThemeOverride } from "@mantine/core";

import {
  ANTD_PRIMARY_SHADE,
  antdPalettes,
  antdScalars,
  darkColors,
  densitySizes,
  type Density,
} from "./antd-tokens";
import { antdVariantColorResolver } from "./variant-colors";

/** DuBois system stack. Weights in product chrome stay 400 and 600. */
const adminFontStack = `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif`;

const { borderRadius, borderRadiusSM, borderRadiusLG, borderRadiusXS } =
  antdScalars;

/** Mantine font sizes and line heights for a density. */
function densityTypeScale(density: Density) {
  const size = densitySizes[density];
  return {
    fontSizes: {
      xs: `${size.fontSizeSM}px`,
      sm: `${size.fontSize}px`,
      md: `${size.fontSizeLG}px`,
      lg: `${size.fontSizeXL}px`,
      xl: `${size.fontSizeHeading3}px`,
    },
    lineHeights: {
      xs: String(size.lineHeightSM / size.fontSizeSM),
      sm: String(size.lineHeightBase / size.fontSize),
      md: String(size.lineHeightLG / size.fontSizeLG),
      lg: String(size.lineHeightXL / size.fontSizeXL),
      xl: String(size.lineHeightHeading3 / size.fontSizeHeading3),
    },
  };
}

/**
 * Theme values that change with density. `theme.other.antd` carries the
 * density's control heights to `cssVariablesResolver`.
 */
export function densityTheme(density: Density): MantineThemeOverride {
  const size = densitySizes[density];
  return {
    ...densityTypeScale(density),
    other: {
      density,
      antd: {
        ...antdScalars,
        ...size,
        lineHeight: size.lineHeightBase / size.fontSize,
      },
    },
  };
}

/**
 * Palettes, type and spacing from `antd-tokens.ts` (compact density).
 * Control heights are mapped to Mantine's component-local variables in `components.ts`.
 */
export const themeTokens = createTheme({
  primaryColor: "blue",
  primaryShade: ANTD_PRIMARY_SHADE,
  defaultRadius: "md",
  autoContrast: true,
  focusRing: "auto",
  cursorType: "pointer",
  respectReducedMotion: true,
  variantColorResolver: antdVariantColorResolver,
  fontFamily: adminFontStack,
  fontFamilyMonospace:
    '"SFMono-Regular", Consolas, "Liberation Mono", Menlo, Courier, monospace',
  ...densityTypeScale("compact"),
  radius: {
    xs: `${borderRadiusXS}px`,
    sm: `${borderRadiusSM}px`,
    md: `${borderRadius}px`,
    lg: `${borderRadiusLG}px`,
    xl: "8px",
  },
  headings: {
    fontFamily: adminFontStack,
    fontWeight: "600",
    sizes: {
      /** Page title, 20/28. */
      h1: { fontSize: "1.25rem", lineHeight: "1.4" },
      /** Section title, 16/24. */
      h2: { fontSize: "1rem", lineHeight: "1.5" },
      h3: { fontSize: "0.875rem", lineHeight: "1.43" },
      h4: { fontSize: "0.8125rem", lineHeight: "1.54" },
      h5: { fontSize: "0.8125rem", lineHeight: "1.54" },
      h6: { fontSize: "0.75rem", lineHeight: "1.33" },
    },
  },
  colors: {
    /** DuBois dark greys, used by Mantine internals in the dark scheme. */
    dark: [
      "#e8ecf0",
      "#c0cdd8",
      "#92a4b3",
      "#5f7281",
      "#445461",
      "#37444f",
      "#283035",
      "#1f272d",
      "#11171c",
      "#0b0f12",
    ],
    blue: [...antdPalettes.blue],
    cyan: [...antdPalettes.cyan],
    grape: [...antdPalettes.grape],
    gray: [...antdPalettes.gray],
    green: [...antdPalettes.green],
    indigo: [...antdPalettes.indigo],
    lime: [...antdPalettes.lime],
    orange: [...antdPalettes.orange],
    pink: [...antdPalettes.pink],
    red: [...antdPalettes.red],
    teal: [...antdPalettes.teal],
    violet: [...antdPalettes.violet],
    yellow: [...antdPalettes.yellow],
  },
  shadows: {
    xs: antdScalars.boxShadowTertiary,
    sm: antdScalars.boxShadowTertiary,
    md: antdScalars.boxShadowSecondary,
    lg: antdScalars.boxShadowSecondary,
    xl: antdScalars.boxShadowCard,
  },
  other: {
    density: "compact",
    antd: antdScalars,
    antdDark: darkColors,
  },
  /** DuBois 4px grid: 4, 8, 12, 16 and 24px. */
  spacing: {
    xs: `${antdScalars.paddingXXS}px`,
    sm: `${antdScalars.paddingXS}px`,
    md: `${antdScalars.paddingSM}px`,
    lg: `${antdScalars.padding}px`,
    xl: `${antdScalars.paddingLG}px`,
  },
});
