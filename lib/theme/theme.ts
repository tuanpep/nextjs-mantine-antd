import { mergeThemeOverrides, type CSSVariablesResolver } from "@mantine/core";

import { antdComponentTokens } from "./antd-tokens";
import { themeComponents } from "./components";
import { themeTokens } from "./tokens";
import { antdColorSchemeVariables, readAntdScalars } from "./variant-colors";

export const theme = mergeThemeOverrides(themeTokens, themeComponents);

const { Button, Input, Select, Tabs } = antdComponentTokens;

export const cssVariablesResolver: CSSVariablesResolver = (theme) => {
  const antd = readAntdScalars(theme);

  return {
    variables: {
      "--antd-control-height-sm": `${antd.controlHeightSM}px`,
      "--antd-control-height": `${antd.controlHeight}px`,
      "--antd-control-height-lg": `${antd.controlHeightLG}px`,
      "--antd-motion-duration-mid": "0.2s",
      "--antd-motion-ease": "cubic-bezier(0.645, 0.045, 0.355, 1)",
      "--antd-color-border": antd.colorBorder,
      "--antd-color-border-secondary": antd.colorBorderSecondary,
      "--antd-color-bg-text-hover": antd.colorFillSecondary,
      "--antd-icon-color": antd.colorTextTertiary,
      "--antd-icon-hover-bg": antd.colorFillSecondary,
      "--antd-primary-active": Button.defaultActiveColor,
      "--antd-button-hover": Button.defaultHoverColor,
      "--antd-button-shadow": Button.defaultShadow,
      "--antd-input-focus-shadow": Input.activeShadow,
      "--antd-input-focus-border": Input.activeBorderColor,
      "--antd-input-hover-border": Input.hoverBorderColor,
      "--antd-control-item-bg-hover": antd.controlItemBgHover,
      "--antd-option-active-bg": Select.optionActiveBg,
      "--antd-option-selected-bg": Select.optionSelectedBg,
      "--antd-option-selected-hover-bg": antd.controlItemBgActiveHover,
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
      "--mantine-color-body": antd.colorBgContainer,
      "--mantine-color-text": antd.colorText,
      "--mantine-color-dimmed": antd.colorTextTertiary,
      "--mantine-color-anchor": antd.colorLink,
      "--mantine-color-placeholder": antd.colorTextPlaceholder,
      "--mantine-color-default": antd.colorBgContainer,
      "--mantine-color-default-hover": antd.controlItemBgHover,
      "--mantine-color-default-color": antd.colorText,
      "--mantine-color-default-border": antd.colorBorder,
      "--mantine-color-disabled": antd.controlItemBgHover,
      "--mantine-color-disabled-border": antd.colorBorder,
      "--mantine-color-disabled-color": antd.colorTextPlaceholder,
      ...antdColorSchemeVariables(theme),
    },
    dark: {},
  };
};
