import { mergeThemeOverrides, type CSSVariablesResolver } from "@mantine/core";

import { antdComponentTokens, antdScalars } from "./antd-tokens";
import { themeComponents } from "./components";
import { themeTokens } from "./tokens";

export const theme = mergeThemeOverrides(themeTokens, themeComponents);

const { Button, Input, Select, Tabs } = antdComponentTokens;

export const cssVariablesResolver: CSSVariablesResolver = () => ({
  variables: {
    "--antd-control-height-sm": `${antdScalars.controlHeightSM}px`,
    "--antd-control-height": `${antdScalars.controlHeight}px`,
    "--antd-control-height-lg": `${antdScalars.controlHeightLG}px`,
    "--antd-motion-duration-mid": "0.2s",
    "--antd-motion-ease": "cubic-bezier(0.645, 0.045, 0.355, 1)",
    "--antd-color-border": antdScalars.colorBorder,
    "--antd-color-border-secondary": antdScalars.colorBorderSecondary,
    "--antd-icon-color": antdScalars.colorTextTertiary,
    "--antd-icon-hover-bg": antdScalars.colorFillSecondary,
    "--antd-primary-active": Button.defaultActiveColor,
    "--antd-button-hover": Button.defaultHoverColor,
    "--antd-button-shadow": Button.defaultShadow,
    "--antd-button-padding": `${Button.paddingInline}px`,
    "--antd-button-padding-sm": `${Button.paddingInlineSM}px`,
    "--antd-input-padding": `${Input.paddingInline}px`,
    "--antd-input-padding-sm": `${Input.paddingInlineSM}px`,
    "--antd-input-focus-shadow": Input.activeShadow,
    "--antd-input-focus-border": Input.activeBorderColor,
    "--antd-input-hover-border": Input.hoverBorderColor,
    "--antd-control-item-bg-hover": antdScalars.controlItemBgHover,
    "--antd-option-active-bg": Select.optionActiveBg,
    "--antd-option-selected-bg": Select.optionSelectedBg,
    "--antd-option-selected-hover-bg": antdScalars.controlItemBgActiveHover,
    "--antd-option-selected-color": Select.optionSelectedColor,
    "--antd-option-selected-weight": String(Select.optionSelectedFontWeight),
    "--antd-option-padding": Select.optionPadding,
    "--antd-option-height": `${Select.optionHeight}px`,
    "--antd-tab-color": Tabs.itemColor,
    "--antd-tab-hover-color": Tabs.itemHoverColor,
    "--antd-tab-selected-color": Tabs.itemSelectedColor,
    "--antd-tab-gap": `${Tabs.horizontalItemGutter}px`,
    "--antd-tab-padding": Tabs.horizontalItemPadding,
  },
  light: {
    "--mantine-color-body": antdScalars.colorBgLayout,
    "--mantine-color-text": antdScalars.colorText,
    "--mantine-color-dimmed": antdScalars.colorTextTertiary,
    "--mantine-color-anchor": antdScalars.colorLink,
    "--mantine-color-error": antdScalars.colorError,
    "--mantine-color-placeholder": antdScalars.colorTextPlaceholder,
    "--mantine-color-default": antdScalars.colorBgContainer,
    "--mantine-color-default-hover": antdScalars.controlItemBgHover,
    "--mantine-color-default-color": antdScalars.colorText,
    "--mantine-color-default-border": antdScalars.colorBorder,
    "--mantine-color-disabled": antdScalars.controlItemBgHover,
    "--mantine-color-disabled-border": antdScalars.colorBorder,
    "--mantine-color-disabled-color": antdScalars.colorTextPlaceholder,
  },
  dark: {},
});
