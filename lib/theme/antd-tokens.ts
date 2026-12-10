/**
 * AI-console tokens modelled on Databricks DuBois (`@databricks/design-system`
 * `dubois-colors.less`, light and dark). Ant Design token names, DuBois values:
 * blue `#2272B4` primary, neutral greys, 4px radius, a 4px spacing grid, and
 * compact (13px text, 32px controls) or comfortable density.
 * DuBois ramps have 8 steps (100–800); two darker steps are appended so
 * Mantine gets 10, with the seed at index 5.
 */

/** DuBois `blue600`: primary action, link and focus. */
export const ANTD_COLOR_PRIMARY = "#2272b4";

/** DuBois `green600` (`textValidationSuccess`). */
export const ANTD_COLOR_SUCCESS = "#277c43";

/** DuBois `red600` (danger primary action and `textValidationDanger`). */
export const ANTD_COLOR_ERROR = "#c82d4c";

/** DuBois `yellow500`. Warning text uses `yellow600`. */
export const ANTD_COLOR_WARNING = "#de7921";

/** Palette index of each seed color. */
export const ANTD_PRIMARY_SHADE = 5;

const normalizeShadow = (value: string) =>
  value.replace(/\s+/g, " ").replace(/,\s+/g, ", ").trim();

/** DuBois `textSecondary` / `textPlaceholder`. */
const textSecondary = "#6f6f6f";

/**
 * Colors that change with the color scheme. Components read them through
 * `antdColorVars` (CSS variables) so light and dark share one set of overrides.
 */
export const lightColors = {
  colorPrimary: ANTD_COLOR_PRIMARY,
  colorLink: ANTD_COLOR_PRIMARY,
  /** Primary text on hover and press, such as default buttons (`blue700/800`). */
  colorPrimaryTextHover: "#0e538b",
  colorPrimaryTextActive: "#04355d",
  /** DuBois `textPrimary`. */
  colorText: "#161616",
  colorTextSecondary: textSecondary,
  colorTextTertiary: textSecondary,
  colorTextDescription: textSecondary,
  colorTextPlaceholder: textSecondary,
  /** Disabled controls: recessed fill, lighter border and text (`neutral100/200/400`). */
  colorBgContainerDisabled: "#ebebeb",
  colorBorderDisabled: "#d8d8d8",
  colorTextDisabled: "#a2a2a2",
  /** DuBois default action border (`neutral300`). */
  colorBorder: "#cbcbcb",
  /** DuBois `border` / `borderDecorative` (`neutral100`). */
  colorBorderSecondary: "#ebebeb",
  /** Hovered control border: DuBois default action border hover (`blue600`). */
  colorBorderHover: ANTD_COLOR_PRIMARY,
  /** Pressed control border (`blue800`). */
  colorBorderActive: "#04355d",
  /** DuBois `borderAccessible`: unchecked checkboxes and radios. */
  colorStrokeAccessible: textSecondary,
  /** Row and nav hover: DuBois table row hover rgba(82,82,82,0.04) on white. */
  colorFillHover: "#f8f8f8",
  /** Selected nav item fill (`neutral100`). */
  colorFillSelected: "#ebebeb",
  /** DuBois `backgroundSecondary` (`neutral050`). */
  colorBgLayout: "#f7f7f7",
  /** Recessed control fill, such as the segmented track (`neutral100`). */
  colorBgInset: "#ebebeb",
  /** Page, header, sidebar, and cards. One surface so the shell stays consistent. */
  colorBgContainer: "#ffffff",
  /** Elevated floaters (dropdown, menu, modal). */
  colorBgElevated: "#ffffff",
  colorFillSecondary: "rgba(82, 82, 82, 0.08)",
  /** Collapse (accordion) header fill. Table headers stay on `colorBgContainer`. */
  colorFillAlter: "rgba(82, 82, 82, 0.04)",
  /** DuBois `overlay` behind modals, drawers and tours. */
  colorBgMask: "rgba(0, 0, 0, 0.26)",
  /** DuBois tooltip surface. */
  colorBgSpotlight: "#161616",
  colorSuccess: ANTD_COLOR_SUCCESS,
  colorError: ANTD_COLOR_ERROR,
  colorWarning: ANTD_COLOR_WARNING,
  controlItemBgHover: "rgba(82, 82, 82, 0.04)",
  /** Active option fill (`blue100`). */
  controlItemBgActive: "#f0f8ff",
  controlItemBgActiveHover: "#d7edfe",
  /** Focus ring around the `blue600` border. */
  controlOutline: "rgba(34, 114, 180, 0.2)",
  /** DuBois `elevation-selected`. */
  boxShadowTertiary: normalizeShadow(
    "0 1px 2px rgba(0, 0, 0, 0.1), 0 1px 3px rgba(0, 0, 0, 0.06)",
  ),
  /** DuBois `elevation-med`: dropdowns, menus and popovers. */
  boxShadowSecondary: normalizeShadow(
    "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
  ),
  /** DuBois `elevation-high`: dialogs and drawers. */
  boxShadowCard: normalizeShadow(
    "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
  ),
};

export type SchemeColors = Record<keyof typeof lightColors, string>;
export type SchemeColorKey = keyof SchemeColors;

/**
 * DuBois dark theme: grey800 surfaces, grey100 text and lighter blue for
 * links and focus. Filled actions keep the light-scheme blue.
 */
export const darkColors: SchemeColors = {
  colorPrimary: ANTD_COLOR_PRIMARY,
  colorLink: "#8acaff",
  colorPrimaryTextHover: "#8acaff",
  colorPrimaryTextActive: "#bae1fc",
  colorText: "#e8ecf0",
  colorTextSecondary: "#92a4b3",
  colorTextTertiary: "#92a4b3",
  colorTextDescription: "#92a4b3",
  colorTextPlaceholder: "#92a4b3",
  colorBgContainerDisabled: "#1f272d",
  colorBorderDisabled: "#283035",
  colorTextDisabled: "#5f7281",
  colorBorder: "#445461",
  colorBorderSecondary: "#283035",
  colorBorderHover: "#4299e0",
  colorBorderActive: "#8acaff",
  colorStrokeAccessible: "#92a4b3",
  colorFillHover: "#182026",
  colorFillSelected: "#283035",
  colorBgLayout: "#1f272d",
  colorBgInset: "#283035",
  colorBgContainer: "#11171c",
  colorBgElevated: "#1f272d",
  colorFillSecondary: "rgba(255, 255, 255, 0.08)",
  colorFillAlter: "rgba(255, 255, 255, 0.04)",
  colorBgMask: "rgba(0, 0, 0, 0.6)",
  colorBgSpotlight: "#37444f",
  colorSuccess: "#3ba65e",
  colorError: "#e65b77",
  colorWarning: "#f2be88",
  controlItemBgHover: "rgba(255, 255, 255, 0.04)",
  controlItemBgActive: "rgba(66, 153, 224, 0.16)",
  controlItemBgActiveHover: "rgba(66, 153, 224, 0.24)",
  controlOutline: "rgba(66, 153, 224, 0.4)",
  boxShadowTertiary: normalizeShadow(
    "0 1px 2px rgba(0, 0, 0, 0.4), 0 1px 3px rgba(0, 0, 0, 0.3)",
  ),
  boxShadowSecondary: normalizeShadow(
    "0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.4)",
  ),
  boxShadowCard: normalizeShadow(
    "0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -4px rgba(0, 0, 0, 0.4)",
  ),
};

const kebab = (key: string) =>
  key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

/** CSS variable name for each scheme color, such as `--antd-color-bg-container`. */
export const antdColorVarName = (key: SchemeColorKey) => `--antd-${kebab(key)}`;

/** `var(--antd-…)` reference for each scheme color. */
export const antdColorVars = Object.fromEntries(
  Object.keys(lightColors).map((key) => [
    key,
    `var(${antdColorVarName(key as SchemeColorKey)})`,
  ]),
) as Record<SchemeColorKey, string>;

export const densities = ["compact", "comfortable"] as const;
export type Density = (typeof densities)[number];

/**
 * Type scale and control heights per density. Compact is the DuBois default
 * (13px text, 32px controls); comfortable is one step larger.
 */
export const densitySizes = {
  compact: {
    /** DuBois `font-size-base`. */
    fontSize: 13,
    fontSizeSM: 12,
    /** DuBois `font-size-md`. */
    fontSizeLG: 14,
    /** Ant `fontSizeXL`: section titles (DuBois `font-size-xl`). */
    fontSizeXL: 16,
    /** Ant `fontSizeHeading3`: page titles (DuBois `font-size-2xl`). */
    fontSizeHeading3: 20,
    /** Line boxes: 16, 20, 20, 24 and 28px. */
    lineHeightSM: 16,
    lineHeightBase: 20,
    lineHeightLG: 20,
    lineHeightXL: 24,
    lineHeightHeading3: 28,
    controlHeight: 32,
    controlHeightSM: 24,
    controlHeightLG: 40,
  },
  comfortable: {
    fontSize: 14,
    fontSizeSM: 12,
    fontSizeLG: 16,
    fontSizeXL: 18,
    fontSizeHeading3: 22,
    lineHeightSM: 18,
    lineHeightBase: 22,
    lineHeightLG: 24,
    lineHeightXL: 26,
    lineHeightHeading3: 30,
    controlHeight: 36,
    controlHeightSM: 28,
    controlHeightLG: 44,
  },
} satisfies Record<Density, Record<string, number>>;

export const antdScalars = {
  ...lightColors,
  ...densitySizes.compact,
  /** Line height of body text as a ratio. */
  lineHeight:
    densitySizes.compact.lineHeightBase / densitySizes.compact.fontSize,
  controlOutlineWidth: 2,
  borderRadius: 4,
  borderRadiusSM: 2,
  borderRadiusLG: 8,
  borderRadiusXS: 2,
  paddingXXS: 4,
  paddingXS: 8,
  paddingSM: 12,
  padding: 16,
  paddingLG: 24,
  marginXS: 8,
  marginSM: 12,
  /** Ant `motionDurationMid` in seconds and `motionEaseInOut`. */
  motionDurationMid: 0.2,
  motionEaseInOut: "cubic-bezier(0.645, 0.045, 0.355, 1)",
};

export type AntdScalars = typeof antdScalars;

/** Sizes as CSS variables so density can change them without new overrides. */
export const antdSizeVars = {
  controlHeight: "var(--antd-control-height)",
  controlHeightSM: "var(--antd-control-height-sm)",
  controlHeightLG: "var(--antd-control-height-lg)",
  fontSize: "var(--mantine-font-size-sm)",
  fontSizeSM: "var(--mantine-font-size-xs)",
  fontSizeLG: "var(--mantine-font-size-md)",
  fontSizeXL: "var(--mantine-font-size-lg)",
  lineHeight: "var(--mantine-line-height-sm)",
} as const;

export const antdPalettes = {
  /** DuBois blue100–800. Hover `blue700`, pressed `blue800`. */
  blue: [
    "#f0f8ff",
    "#d7edfe",
    "#bae1fc",
    "#8acaff",
    "#4299e0",
    ANTD_COLOR_PRIMARY,
    "#0e538b",
    "#04355d",
    "#03253f",
    "#021a2d",
  ],
  /** DuBois green100–800. */
  green: [
    "#f3fcf6",
    "#d4f7df",
    "#b1ecc5",
    "#8ddda8",
    "#3ba65e",
    ANTD_COLOR_SUCCESS,
    "#115026",
    "#093919",
    "#062a12",
    "#041c0c",
  ],
  /** DuBois red100–800. Danger hover `red700`, pressed `red800`. */
  red: [
    "#fff5f7",
    "#fde2e8",
    "#fbd0d8",
    "#f792a6",
    "#e65b77",
    ANTD_COLOR_ERROR,
    "#9e102c",
    "#630316",
    "#45020f",
    "#2e010a",
  ],
  /** DuBois yellow100–800 (Mantine `orange`). Warning text is `yellow600`. */
  orange: [
    "#fff9eb",
    "#fceaca",
    "#f8d4a5",
    "#f2be88",
    ANTD_COLOR_WARNING,
    "#be501e",
    "#93320b",
    "#5f1b02",
    "#421301",
    "#2c0d01",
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
  /** DuBois neutral050–800 for fills and borders. Text roles stay on the scalars. */
  gray: [
    "#f7f7f7",
    "#ebebeb",
    "#d8d8d8",
    "#cbcbcb",
    "#a2a2a2",
    "#939393",
    "#6f6f6f",
    "#525252",
    "#262626",
    "#161616",
  ],
  yellow: [
    "#feffe6",
    "#ffffb8",
    "#fffb8f",
    "#fff566",
    "#ffec3d",
    "#fadb14",
    "#d4b106",
    "#ad8b00",
    "#876800",
    "#614700",
  ],
  lime: [
    "#fcffe6",
    "#f4ffb8",
    "#eaff8f",
    "#d3f261",
    "#bae637",
    "#a0d911",
    "#7cb305",
    "#5b8c00",
    "#3f6600",
    "#254000",
  ],
  /**
   * Ant has no teal preset. Generated with `@ant-design/colors` `generate()`
   * from `#20c997` so the seed stays at index 5.
   */
  teal: [
    "#f0fff8",
    "#cafce7",
    "#99f0cd",
    "#6de3b8",
    "#45d6a6",
    "#20c997",
    "#12a37c",
    "#077d62",
    "#015746",
    "#003028",
  ],
  /** Ant `geekblue` preset. */
  indigo: [
    "#f0f5ff",
    "#d6e4ff",
    "#adc6ff",
    "#85a5ff",
    "#597ef7",
    "#2f54eb",
    "#1d39c4",
    "#10239e",
    "#061178",
    "#030852",
  ],
  /** Ant `purple` preset. */
  grape: [
    "#f9f0ff",
    "#efdbff",
    "#d3adf7",
    "#b37feb",
    "#9254de",
    "#722ed1",
    "#531dab",
    "#391085",
    "#22075e",
    "#120338",
  ],
  /**
   * Ant has no violet preset. Generated with `generate()` from `#7c3aed`
   * so it stays distinct from `grape` (`purple`).
   */
  violet: [
    "#f8f0ff",
    "#f0e0ff",
    "#d9b8ff",
    "#bf8fff",
    "#a064fa",
    "#7c3aed",
    "#5b26c7",
    "#4016a1",
    "#290b7a",
    "#190754",
  ],
  /** Ant `magenta` preset. */
  pink: [
    "#fff0f6",
    "#ffd6e7",
    "#ffadd2",
    "#ff85c0",
    "#f759ab",
    "#eb2f96",
    "#c41d7f",
    "#9e1068",
    "#780650",
    "#520339",
  ],
} as const;

export type AntdPaletteName = keyof typeof antdPalettes;

/**
 * Filled color index and on-light text index.
 * Hover is one step darker than filled. Active is two steps darker.
 * Text (light, subtle, outline) and filled labels keep 4.5:1 contrast:
 * bright ramps use a darker text step, and mid-tone ramps fill one step
 * darker so their white labels stay readable.
 */
export const antdPaletteRoles = {
  blue: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  green: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  red: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  orange: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  cyan: { filled: ANTD_PRIMARY_SHADE, text: 7 },
  yellow: { filled: ANTD_PRIMARY_SHADE, text: 8 },
  lime: { filled: ANTD_PRIMARY_SHADE, text: 8 },
  teal: { filled: ANTD_PRIMARY_SHADE, text: 7 },
  indigo: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  grape: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  violet: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  pink: { filled: 6, text: 6 },
  gray: { filled: 6, text: 6 },
} as const satisfies Record<AntdPaletteName, { filled: number; text: number }>;

export const isAntdPaletteName = (value: string): value is AntdPaletteName =>
  value in antdPaletteRoles;

/** Dark-scheme text index: light enough for 4.5:1 on dark surfaces. */
export const antdDarkTextShade = 3;

export const paletteTextColor = (
  name: AntdPaletteName,
  colors: Pick<SchemeColors, "colorTextSecondary"> = lightColors,
) =>
  name === "gray"
    ? colors.colorTextSecondary
    : antdPalettes[name][antdPaletteRoles[name].text];

export const paletteDarkTextColor = (
  name: AntdPaletteName,
  colors: Pick<SchemeColors, "colorTextSecondary"> = darkColors,
) =>
  name === "gray"
    ? colors.colorTextSecondary
    : antdPalettes[name][antdDarkTextShade];

export const paletteActiveColor = (name: AntdPaletteName) =>
  antdPalettes[name][antdPaletteRoles[name].filled + 2];

const V = antdColorVars;
const S = antdSizeVars;

/**
 * Ant component token names. Colors and sizes are CSS variables so they follow
 * the color scheme and density.
 */
export const antdComponentTokens = {
  Button: {
    paddingInline: antdScalars.paddingSM - 1,
    paddingInlineSM: antdScalars.paddingXS - 1,
    /** DuBois default action: surface fill, blue border and dark-blue text on hover. */
    defaultHoverBg: V.colorBgContainer,
    defaultHoverColor: V.colorPrimaryTextHover,
    defaultHoverBorderColor: V.colorBorderHover,
    defaultActiveBg: V.colorBgContainer,
    defaultActiveColor: V.colorPrimaryTextActive,
    defaultActiveBorderColor: V.colorBorderActive,
    fontWeight: 600,
  },
  Input: {
    /** Focus turns the whole border brand blue and adds a soft ring. */
    activeBorderColor: V.colorPrimary,
    activeShadow: `0 0 0 ${antdScalars.controlOutlineWidth}px ${V.controlOutline}`,
    hoverBorderColor: V.colorBorderHover,
    paddingInline: antdScalars.paddingXS - 1,
    paddingInlineSM: antdScalars.paddingXXS + 3,
  },
  Select: {
    optionActiveBg: V.controlItemBgHover,
    optionSelectedBg: V.controlItemBgActive,
    optionSelectedColor: V.colorText,
    optionSelectedFontWeight: 600,
    optionPadding: `6px ${antdScalars.paddingXS}px`,
    optionHeight: S.controlHeight,
  },
  Tabs: {
    itemColor: V.colorTextSecondary,
    itemHoverColor: V.colorText,
    itemSelectedColor: V.colorText,
    /** Underline under the selected tab; hovered tabs show a neutral one. */
    inkBarColor: V.colorPrimary,
    inkBarHoverColor: V.colorBorderHover,
    inkBarHeight: 3,
    /** Fixed tab gap. It is not `margin`. */
    horizontalItemGutter: 16,
    horizontalItemPadding: `${antdScalars.paddingXS}px 0`,
  },
  Table: {
    headerBg: V.colorBgContainer,
    headerColor: V.colorTextSecondary,
    rowHoverBg: V.colorFillHover,
    borderColor: V.colorBorderSecondary,
  },
  NavLink: {
    height: S.controlHeight,
    hoverBg: V.colorFillHover,
    selectedBg: V.colorFillSelected,
    selectedColor: V.colorText,
    indicatorColor: V.colorPrimary,
    indicatorWidth: 3,
  },
  Card: {
    borderColor: V.colorBorderSecondary,
    hoverBorderColor: V.colorBorderHover,
    hoverShadow: "var(--mantine-shadow-xs)",
  },
  /** Selected item is filled with the primary color; the track fits its items. */
  Segmented: {
    trackBg: V.colorBgInset,
    trackPadding: 2,
    itemSelectedBg: ANTD_COLOR_PRIMARY,
    itemSelectedColor: "#ffffff",
    itemColor: V.colorTextSecondary,
    /** Block padding so the control matches `controlHeight` (2 + p + 20 + p + 2). */
    itemPaddingBlock: `calc((${S.controlHeight} - 24px) / 2)`,
    itemPaddingInline: antdScalars.paddingXS + 2,
    itemLineHeight: 20,
  },
  Modal: {
    contentBg: V.colorBgElevated,
    titleFontSize: S.fontSizeXL,
    /** Block half of `contentPadding`. */
    paddingBlock: antdScalars.padding,
    paddingInline: antdScalars.padding,
    /** Gap between the title row and the body. */
    headerMarginBottom: antdScalars.marginSM,
  },
} as const;
