/**
 * Ant Design 6.7.1 default light tokens from `theme.getDesignToken()`
 * and `@ant-design/colors` presets. The seed sits at palette index 5.
 */

/** Default `colorPrimary` / `colorLink` / `colorInfo`. */
export const ANTD_COLOR_PRIMARY = "#1677ff";

/** Default `colorSuccess`. */
export const ANTD_COLOR_SUCCESS = "#52c41a";

/** Ant `generate()` places the seed at palette index 5. */
export const ANTD_PRIMARY_SHADE = 5;

const normalizeShadow = (value: string) =>
  value.replace(/\s+/g, " ").replace(/,\s+/g, ", ").trim();

const textTertiary = "rgba(0, 0, 0, 0.45)";

export const antdScalars = {
  colorPrimary: ANTD_COLOR_PRIMARY,
  colorLink: ANTD_COLOR_PRIMARY,
  colorText: "rgba(0, 0, 0, 0.88)",
  colorTextSecondary: "rgba(0, 0, 0, 0.65)",
  colorTextTertiary: textTertiary,
  colorTextDescription: textTertiary,
  colorTextPlaceholder: "rgba(0, 0, 0, 0.25)",
  colorBorder: "#d9d9d9",
  colorBorderSecondary: "#f0f0f0",
  colorBgLayout: "#f5f5f5",
  colorBgContainer: "#ffffff",
  /** Elevated floaters (dropdown, menu, modal). */
  colorBgElevated: "#ffffff",
  colorFillSecondary: "rgba(0, 0, 0, 0.06)",
  /** Table header and collapse header (`colorFillAlter`). */
  colorFillAlter: "rgba(0, 0, 0, 0.02)",
  colorBgMask: "rgba(0, 0, 0, 0.45)",
  /** Tooltip surface (`colorBgSpotlight`). */
  colorBgSpotlight: "rgba(0, 0, 0, 0.85)",
  colorSuccess: ANTD_COLOR_SUCCESS,
  colorError: "#ff4d4f",
  colorWarning: "#faad14",
  controlHeight: 32,
  controlHeightSM: 24,
  controlHeightLG: 40,
  controlItemBgHover: "rgba(0, 0, 0, 0.04)",
  /** Active option fill (`colorPrimaryBg`, blue-1). */
  controlItemBgActive: "#e6f4ff",
  controlItemBgActiveHover: "#bae0ff",
  /** Focus ring (`controlOutline` / `controlTmpOutline`). */
  controlOutline: "rgba(5, 145, 255, 0.1)",
  controlTmpOutline: "rgba(0, 0, 0, 0.02)",
  controlOutlineWidth: 2,
  borderRadius: 6,
  borderRadiusSM: 4,
  borderRadiusLG: 8,
  borderRadiusXS: 2,
  fontSize: 14,
  fontSizeSM: 12,
  fontSizeLG: 16,
  lineHeight: 1.5714285714285714,
  paddingXXS: 4,
  paddingXS: 8,
  paddingSM: 12,
  padding: 16,
  paddingLG: 24,
  marginXS: 8,
  marginSM: 12,
  margin: 16,
  marginLG: 24,
  boxShadowTertiary: normalizeShadow(
    "0 1px 2px 0 rgba(0, 0, 0, 0.05), 0 1px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px 0 rgba(0, 0, 0, 0.03)",
  ),
  /** Popup / dropdown elevation (Ant Dropdown, Select, Menu). */
  boxShadowSecondary: normalizeShadow(
    "0 6px 16px 0 rgba(0, 0, 0, 0.08), 0 3px 6px -4px rgba(0, 0, 0, 0.12), 0 9px 28px 8px rgba(0, 0, 0, 0.05)",
  ),
} as const;

export const antdPalettes = {
  blue: [
    "#e6f4ff",
    "#bae0ff",
    "#91caff",
    "#69b1ff",
    "#4096ff",
    ANTD_COLOR_PRIMARY,
    "#0958d9",
    "#003eb3",
    "#002c8c",
    "#001d66",
  ],
  green: [
    "#f6ffed",
    "#d9f7be",
    "#b7eb8f",
    "#95de64",
    "#73d13d",
    ANTD_COLOR_SUCCESS,
    "#389e0d",
    "#237804",
    "#135200",
    "#092b00",
  ],
  red: [
    "#fff1f0",
    "#ffccc7",
    "#ffa39e",
    "#ff7875",
    "#ff4d4f",
    "#f5222d",
    "#cf1322",
    "#a8071a",
    "#820014",
    "#5c0011",
  ],
  /** Ant `gold` preset. `colorWarning` is `#faad14`; Mantine maps it to `orange`. */
  orange: [
    "#fffbe6",
    "#fff1b8",
    "#ffe58f",
    "#ffd666",
    "#ffc53d",
    "#faad14",
    "#d48806",
    "#ad6800",
    "#874d00",
    "#613400",
  ],
  cyan: [
    "#e6fffb",
    "#b5f5ec",
    "#87e8de",
    "#5cdbd3",
    "#36cfc9",
    "#13c2c2",
    "#08979c",
    "#006d75",
    "#00474f",
    "#002329",
  ],
  /** Neutral steps behind `colorBgLayout`, `colorBorder`, and secondary text. */
  gray: [
    "#fafafa",
    "#f5f5f5",
    "#f0f0f0",
    "#d9d9d9",
    "#bfbfbf",
    "#8c8c8c",
    "#595959",
    "#434343",
    "#262626",
    "#141414",
  ],
} as const;

/** Ant component token names mapped to this app's light palette. */
export const antdComponentTokens = {
  Button: {
    paddingInline: antdScalars.padding - 1,
    paddingInlineSM: antdScalars.paddingXS - 1,
    defaultHoverColor: antdPalettes.blue[4],
    defaultActiveColor: antdPalettes.blue[6],
    defaultShadow: `0 ${antdScalars.controlOutlineWidth}px 0 ${antdScalars.controlTmpOutline}`,
    primaryShadow: `0 ${antdScalars.controlOutlineWidth}px 0 ${antdScalars.controlOutline}`,
  },
  Input: {
    activeBorderColor: antdScalars.colorPrimary,
    hoverBorderColor: antdPalettes.blue[4],
    activeShadow: `0 0 0 ${antdScalars.controlOutlineWidth}px ${antdScalars.controlOutline}`,
    paddingInline: antdScalars.paddingSM - 1,
    paddingInlineSM: antdScalars.paddingXS - 1,
  },
  Select: {
    optionActiveBg: antdScalars.controlItemBgHover,
    optionSelectedBg: antdScalars.controlItemBgActive,
    optionSelectedColor: antdScalars.colorText,
    optionSelectedFontWeight: 600,
    optionPadding: `5px ${antdScalars.paddingSM}px`,
    optionHeight: antdScalars.controlHeight,
  },
  Tabs: {
    itemColor: antdScalars.colorTextSecondary,
    itemHoverColor: antdScalars.colorPrimary,
    itemSelectedColor: antdScalars.colorPrimary,
    horizontalItemGutter: antdScalars.margin,
    horizontalItemPadding: `${antdScalars.paddingSM}px 0`,
  },
  Table: {
    headerBg: antdScalars.colorFillAlter,
    headerColor: antdScalars.colorText,
    rowHoverBg: antdScalars.colorFillSecondary,
    borderColor: antdScalars.colorBorderSecondary,
  },
  Segmented: {
    trackBg: antdScalars.colorBgLayout,
    trackPadding: 2,
    itemSelectedBg: antdScalars.colorBgContainer,
    itemSelectedColor: antdScalars.colorText,
  },
  Modal: {
    contentBg: antdScalars.colorBgElevated,
    titleFontSize: antdScalars.fontSizeLG,
    paddingBlock: 20,
    paddingInline: antdScalars.paddingLG,
  },
} as const;
