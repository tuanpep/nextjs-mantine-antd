import { createTheme } from "@mantine/core";

import { ANTD_PRIMARY_SHADE, antdPalettes, antdScalars } from "./antd-tokens";
import { antdVariantColorResolver } from "./variant-colors";

/** DuBois system stack. Weights in product chrome stay 400 and 600. */
const adminFontStack = `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif`;

const { borderRadius, borderRadiusSM, borderRadiusLG, borderRadiusXS } =
  antdScalars;

/**
 * Compact palettes, type and spacing from `antd-tokens.ts`.
 * Control heights are mapped to Mantine's component-local variables in `antd.css`.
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
  fontSizes: {
    xs: `${antdScalars.fontSizeSM}px`,
    sm: `${antdScalars.fontSize}px`,
    md: `${antdScalars.fontSizeLG}px`,
    lg: `${antdScalars.fontSizeXL}px`,
    xl: `${antdScalars.fontSizeHeading3}px`,
  },
  /** Line boxes (DuBois): 16, 20, 20, 24 and 28px. */
  lineHeights: {
    xs: String(16 / antdScalars.fontSizeSM),
    sm: String(antdScalars.lineHeight),
    md: String(20 / antdScalars.fontSizeLG),
    lg: String(24 / antdScalars.fontSizeXL),
    xl: String(28 / antdScalars.fontSizeHeading3),
  },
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
    antd: antdScalars,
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
