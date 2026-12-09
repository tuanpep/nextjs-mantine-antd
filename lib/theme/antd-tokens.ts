/**
 * Compact AI-console tokens modelled on Databricks DuBois (classic light
 * theme, `@databricks/design-system` `dubois-colors.less`). Ant Design token
 * names, DuBois values: blue `#2272B4` primary, neutral greys, 4px radius,
 * 13px body text, 32px controls, 32px nav rows and a 4px spacing grid.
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

/** DuBois `borderAccessible`: unchecked checkboxes and radios. */
const strokeAccessible = "#6f6f6f";

const normalizeShadow = (value: string) =>
  value.replace(/\s+/g, " ").replace(/,\s+/g, ", ").trim();

/** DuBois `textSecondary` / `textPlaceholder`. */
const textSecondary = "#6f6f6f";

export const antdScalars = {
  colorPrimary: ANTD_COLOR_PRIMARY,
  colorLink: ANTD_COLOR_PRIMARY,
  /** DuBois `textPrimary`. */
  colorText: "#161616",
  colorTextSecondary: textSecondary,
  colorTextTertiary: textSecondary,
  colorTextDescription: textSecondary,
  colorTextPlaceholder: textSecondary,
  /** DuBois default action border (`neutral300`). */
  colorBorder: "#cbcbcb",
  /** DuBois `border` / `borderDecorative` (`neutral100`). */
  colorBorderSecondary: "#ebebeb",
  /** Hovered control border: DuBois default action border hover (`blue600`). */
  colorBorderHover: ANTD_COLOR_PRIMARY,
  /** Pressed control border (`blue800`). */
  colorBorderActive: "#04355d",
  colorStrokeAccessible: strokeAccessible,
  /** Row and nav hover: DuBois table row hover rgba(82,82,82,0.04) on white. */
  colorFillHover: "#f8f8f8",
  /** Pressed fill: DuBois selected row rgba(82,82,82,0.08) on white. */
  colorFillActive: "#f1f1f1",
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
  /** Table header and collapse header (`colorFillAlter`). */
  colorFillAlter: "rgba(82, 82, 82, 0.04)",
  /** `colorFillAlter` composited on `colorBgContainer`. */
  colorFillAlterSolid: "#f8f8f8",
  /** DuBois `overlay`. */
  colorBgMask: "rgba(0, 0, 0, 0.26)",
  /** DuBois tooltip surface. */
  colorBgSpotlight: "#161616",
  colorSuccess: ANTD_COLOR_SUCCESS,
  colorError: ANTD_COLOR_ERROR,
  colorWarning: ANTD_COLOR_WARNING,
  controlHeight: 32,
  controlHeightSM: 24,
  controlHeightLG: 40,
  controlItemBgHover: "rgba(82, 82, 82, 0.04)",
  /** Active option fill (`blue100`). */
  controlItemBgActive: "#f0f8ff",
  controlItemBgActiveHover: "#d7edfe",
  /** Focus ring around the `blue600` border. */
  controlOutline: "rgba(34, 114, 180, 0.2)",
  controlTmpOutline: "rgba(0, 0, 0, 0.02)",
  controlOutlineWidth: 2,
  borderRadius: 4,
  borderRadiusSM: 2,
  borderRadiusLG: 8,
  borderRadiusXS: 2,
  /** DuBois `font-size-base`. */
  fontSize: 13,
  fontSizeSM: 12,
  /** DuBois `font-size-md`. */
  fontSizeLG: 14,
  /** Ant `fontSizeXL`: section titles (DuBois `font-size-xl`). */
  fontSizeXL: 16,
  /** Ant `fontSizeHeading3`: page titles (DuBois `font-size-2xl`). */
  fontSizeHeading3: 20,
  /** 20px line box on 13px text. */
  lineHeight: 20 / 13,
  paddingXXS: 4,
  paddingXS: 8,
  paddingSM: 12,
  padding: 16,
  paddingLG: 24,
  marginXS: 8,
  marginSM: 12,
  margin: 16,
  marginLG: 24,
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
} as const;

export type AntdScalars = typeof antdScalars;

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
 * Bright ramps use a darker text step so small type stays readable.
 */
export const antdPaletteRoles = {
  blue: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  green: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  red: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  orange: { filled: 4, text: ANTD_PRIMARY_SHADE },
  cyan: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  yellow: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  lime: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  teal: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  indigo: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  grape: { filled: ANTD_PRIMARY_SHADE, text: ANTD_PRIMARY_SHADE },
  violet: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  pink: { filled: ANTD_PRIMARY_SHADE, text: 6 },
  gray: { filled: ANTD_PRIMARY_SHADE, text: 6 },
} as const satisfies Record<AntdPaletteName, { filled: number; text: number }>;

export const isAntdPaletteName = (value: string): value is AntdPaletteName =>
  value in antdPaletteRoles;

export const paletteTextColor = (
  name: AntdPaletteName,
  scalars: AntdScalars = antdScalars,
) =>
  name === "gray"
    ? scalars.colorTextSecondary
    : antdPalettes[name][antdPaletteRoles[name].text];

export const paletteActiveColor = (name: AntdPaletteName) =>
  antdPalettes[name][antdPaletteRoles[name].filled + 2];

/** Ant component token names mapped to this app's light palette. */
export const antdComponentTokens = {
  Button: {
    paddingInline: antdScalars.paddingSM - 1,
    paddingInlineSM: antdScalars.paddingXS - 1,
    /** DuBois default action: white fill, blue border and dark-blue text on hover. */
    defaultHoverBg: antdScalars.colorBgContainer,
    defaultHoverColor: "#0e538b",
    defaultHoverBorderColor: antdScalars.colorBorderHover,
    defaultActiveBg: antdScalars.colorBgContainer,
    defaultActiveColor: "#04355d",
    defaultActiveBorderColor: antdScalars.colorBorderActive,
    fontWeight: 600,
  },
  Input: {
    /** Focus turns the whole border brand blue and adds a soft ring. */
    activeBorderColor: antdScalars.colorPrimary,
    activeShadow: `0 0 0 ${antdScalars.controlOutlineWidth}px ${antdScalars.controlOutline}`,
    hoverBorderColor: antdScalars.colorBorderHover,
    paddingInline: antdScalars.paddingXS - 1,
    paddingInlineSM: antdScalars.paddingXXS + 3,
  },
  Select: {
    optionActiveBg: antdScalars.controlItemBgHover,
    optionSelectedBg: antdScalars.controlItemBgActive,
    optionSelectedColor: antdScalars.colorText,
    optionSelectedFontWeight: 600,
    optionPadding: `6px ${antdScalars.paddingXS}px`,
    optionHeight: antdScalars.controlHeight,
  },
  Tabs: {
    itemColor: antdScalars.colorTextSecondary,
    itemHoverColor: antdScalars.colorText,
    itemSelectedColor: antdScalars.colorText,
    /** Underline under the selected tab; hovered tabs show a neutral one. */
    inkBarColor: antdScalars.colorPrimary,
    inkBarHoverColor: antdScalars.colorBorderHover,
    inkBarHeight: 3,
    /** Fixed tab gap. It is not `margin`. */
    horizontalItemGutter: 16,
    horizontalItemPadding: `${antdScalars.paddingXS}px 0`,
  },
  Table: {
    headerBg: antdScalars.colorBgContainer,
    headerColor: antdScalars.colorTextSecondary,
    rowHoverBg: antdScalars.colorFillHover,
    borderColor: antdScalars.colorBorderSecondary,
  },
  NavLink: {
    height: 32,
    hoverBg: antdScalars.colorFillHover,
    selectedBg: antdScalars.colorFillSelected,
    selectedColor: antdScalars.colorText,
    indicatorColor: antdScalars.colorPrimary,
    indicatorWidth: 3,
  },
  Card: {
    borderColor: antdScalars.colorBorderSecondary,
    hoverBorderColor: antdScalars.colorBorderHover,
    hoverShadow: antdScalars.boxShadowTertiary,
  },
  /** Selected item is filled with the primary color; the track fits its items. */
  Segmented: {
    trackBg: antdScalars.colorBgInset,
    trackPadding: 2,
    itemSelectedBg: antdScalars.colorPrimary,
    itemSelectedColor: "#ffffff",
    itemColor: antdScalars.colorTextSecondary,
    /** Item padding so the control matches `controlHeight` (2 + 4 + 20 + 4 + 2). */
    itemPaddingBlock: 4,
    itemPaddingInline: antdScalars.paddingXS + 2,
    itemLineHeight: 20,
  },
  Modal: {
    contentBg: antdScalars.colorBgElevated,
    titleFontSize: antdScalars.fontSizeXL,
    /** Block half of `contentPadding`. */
    paddingBlock: antdScalars.padding,
    paddingInline: antdScalars.padding,
    /** Gap between the title row and the body. */
    headerMarginBottom: antdScalars.marginSM,
  },
} as const;
