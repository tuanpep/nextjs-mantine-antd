import {
  ActionIcon,
  Anchor,
  Badge,
  Button,
  Checkbox,
  CloseButton,
  createTheme,
  Input,
  InputBase,
  MultiSelect,
  NativeSelect,
  NumberInput,
  Pagination,
  Paper,
  Radio,
  SegmentedControl,
  Select,
  Table,
  Tabs,
  Text,
  Textarea,
  TextInput,
} from "@mantine/core";

import {
  ANTD_PRIMARY_SHADE,
  antdComponentTokens,
  antdScalars,
  isAntdPaletteName,
  paletteActiveColor,
} from "./antd-tokens";
import { displayComponents } from "./display-components";
import { elevatedDropdownPanelStyles, selectComboboxProps } from "./dropdown";
import { formComponents } from "./form-components";
import { navigationComponents } from "./navigation-components";
import {
  defaultControlSize,
  elevatedRadius,
  overlayComponents,
} from "./overlay-components";
import { semanticTextStyle } from "./semantic-colors";

/** Sizes above the 40px large control, kept for Mantine's lg and xl. */
const extendedControlSize = {
  lg: "48px",
  xl: "56px",
} as const;

const controlSizeVariables = (prefix: string) => ({
  [`--${prefix}-xs`]: `${antdScalars.controlHeightSM}px`,
  [`--${prefix}-sm`]: `${antdScalars.controlHeight}px`,
  [`--${prefix}-md`]: `${antdScalars.controlHeightLG}px`,
  [`--${prefix}-lg`]: extendedControlSize.lg,
  [`--${prefix}-xl`]: extendedControlSize.xl,
});

const inputDefaults = {
  size: defaultControlSize,
} as const;

const { Button: buttonTokens, Segmented } = antdComponentTokens;

export const themeComponents = createTheme({
  components: {
    ...displayComponents,
    ...formComponents,
    ...navigationComponents,
    Text: Text.extend({
      styles: (theme, { c }) => semanticTextStyle(c, theme),
    }),
    Input: Input.extend({
      defaultProps: inputDefaults,
      styles: (_theme, props) => {
        const variant = props.variant ?? "default";
        const quiet = variant === "default" && !props.error && !props.success;
        return {
          wrapper: {
            ...controlSizeVariables("input-height"),
            ...(quiet
              ? {
                  "--input-bd": antdScalars.colorBorder,
                  "--input-bd-focus":
                    antdComponentTokens.Input.activeBorderColor,
                  "--input-padding": `${
                    props.size === "xs"
                      ? antdComponentTokens.Input.paddingInlineSM
                      : antdComponentTokens.Input.paddingInline
                  }px`,
                }
              : {}),
          },
        };
      },
    }),
    InputBase: InputBase.extend({ defaultProps: inputDefaults }),
    Button: Button.extend({
      defaultProps: {
        size: defaultControlSize,
        variant: "default",
      },
      vars: (_theme, { variant }) => ({
        root: {
          ...controlSizeVariables("button-height"),
          "--button-padding-x-xs": `${buttonTokens.paddingInlineSM}px`,
          "--button-padding-x-sm": `${buttonTokens.paddingInline}px`,
          "--button-padding-x-md": `${buttonTokens.paddingInline}px`,
          "--button-hover":
            variant === "default" ? buttonTokens.defaultHoverBg : undefined,
        },
      }),
      styles: (theme, { variant, color }) => {
        if (variant !== "filled") {
          return {};
        }
        const name = typeof color === "string" ? color : theme.primaryColor;
        return {
          root: {
            ...(isAntdPaletteName(name)
              ? { "--antd-button-active-bg": paletteActiveColor(name) }
              : {}),
          },
        };
      },
    }),
    SegmentedControl: SegmentedControl.extend({
      defaultProps: {
        size: "sm",
        withItemsBorders: false,
      },
      styles: (_theme, { fullWidth }) => ({
        root: {
          backgroundColor: Segmented.trackBg,
          padding: Segmented.trackPadding,
          // Fit the items instead of stretching inside flex columns.
          alignSelf: fullWidth ? undefined : "flex-start",
        },
        label: {
          lineHeight: `${Segmented.itemLineHeight}px`,
          fontWeight: 600,
        },
      }),
      vars: (_theme, { color }) => ({
        root: {
          "--sc-padding-sm": `${Segmented.itemPaddingBlock}px ${Segmented.itemPaddingInline}px`,
          "--sc-color": color ? undefined : Segmented.itemSelectedBg,
          "--sc-label-color": color ? undefined : Segmented.itemSelectedColor,
        },
      }),
    }),
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        size: "sm",
        variant: "subtle",
      },
      vars: () => ({
        root: controlSizeVariables("ai-size-input"),
      }),
    }),
    CloseButton: CloseButton.extend({
      defaultProps: { radius: "sm" },
    }),
    TextInput: TextInput.extend({ defaultProps: inputDefaults }),
    NumberInput: NumberInput.extend({ defaultProps: inputDefaults }),
    Select: Select.extend({
      defaultProps: {
        ...inputDefaults,
        comboboxProps: selectComboboxProps,
      },
      styles: elevatedDropdownPanelStyles,
    }),
    MultiSelect: MultiSelect.extend({
      defaultProps: {
        ...inputDefaults,
        comboboxProps: selectComboboxProps,
      },
      styles: elevatedDropdownPanelStyles,
    }),
    NativeSelect: NativeSelect.extend({ defaultProps: inputDefaults }),
    Textarea: Textarea.extend({
      defaultProps: {
        ...inputDefaults,
        minRows: 3,
        autosize: false,
      },
    }),
    Checkbox: Checkbox.extend({
      defaultProps: {
        size: "xs",
        radius: "sm",
      },
    }),
    Radio: Radio.extend({
      defaultProps: {
        size: "xs",
      },
    }),
    Tabs: Tabs.extend({
      defaultProps: {
        color: "blue",
        radius: 0,
        variant: "default",
        activateTabWithKeyboard: true,
      },
    }),
    Table: Table.extend({
      defaultProps: {
        highlightOnHover: true,
        highlightOnHoverColor: antdComponentTokens.Table.rowHoverBg,
        withTableBorder: false,
        borderColor: antdComponentTokens.Table.borderColor,
        withColumnBorders: false,
        verticalSpacing: "sm",
        horizontalSpacing: "sm",
      },
      styles: {
        thead: {
          backgroundColor: antdComponentTokens.Table.headerBg,
        },
        th: {
          backgroundColor: antdComponentTokens.Table.headerBg,
          color: antdComponentTokens.Table.headerColor,
          fontSize: `${antdScalars.fontSize}px`,
          fontWeight: 600,
          lineHeight: String(antdScalars.lineHeight),
        },
      },
    }),
    Badge: Badge.extend({
      defaultProps: {
        variant: "light",
        radius: "md",
        size: "sm",
      },
    }),
    Anchor: Anchor.extend({
      defaultProps: {
        c: `blue.${ANTD_PRIMARY_SHADE}`,
        underline: "hover",
      },
      styles: (theme, { c }) => semanticTextStyle(c, theme),
    }),
    Paper: Paper.extend({
      defaultProps: {
        radius: elevatedRadius,
        withBorder: true,
      },
      styles: {
        root: {
          backgroundColor: antdScalars.colorBgContainer,
          borderColor: antdScalars.colorBorderSecondary,
        },
      },
    }),
    Pagination: Pagination.extend({
      defaultProps: {
        size: "md",
      },
      vars: () => ({
        root: {
          "--pagination-control-fz": `${antdScalars.fontSize}px`,
        },
      }),
    }),
    ...overlayComponents,
  },
});
