import {
  Accordion,
  Breadcrumbs,
  Burger,
  Menubar,
  NavLink,
  Splitter,
  Stepper,
  Toolbar,
  Tree,
} from "@mantine/core";

import { antdComponentTokens, antdScalars } from "./antd-tokens";

const { NavLink: navTokens } = antdComponentTokens;

export const navigationComponents = {
  Burger: Burger.extend({
    defaultProps: { size: 16, lineSize: 2, color: "var(--mantine-color-text)" },
    styles: {
      root: {
        display: "grid",
        placeItems: "center",
        minWidth: antdScalars.controlHeight,
        minHeight: antdScalars.controlHeight,
        borderRadius: antdScalars.borderRadius,
      },
    },
  }),
  Accordion: Accordion.extend({
    defaultProps: { variant: "contained", radius: "lg" },
    styles: (_theme, { variant }) =>
      variant === "contained"
        ? {
            item: { borderColor: antdScalars.colorBorder },
            control: {
              backgroundColor: antdScalars.colorFillAlter,
              padding: `${antdScalars.paddingXS}px ${antdScalars.paddingSM}px`,
            },
            panel: { backgroundColor: antdScalars.colorBgContainer },
            content: { padding: antdScalars.paddingSM },
          }
        : {},
  }),
  Breadcrumbs: Breadcrumbs.extend({
    styles: {
      root: { fontSize: antdScalars.fontSize },
      separator: {
        color: antdScalars.colorTextTertiary,
        marginInline: antdScalars.marginXS,
      },
    },
  }),
  /** Neutral selected fill with a brand indicator bar (see `antd.css`). */
  NavLink: NavLink.extend({
    defaultProps: { variant: "subtle" },
    styles: (_theme, { active }) => ({
      root: {
        minHeight: navTokens.height,
        borderRadius: antdScalars.borderRadius,
        backgroundColor: active ? navTokens.selectedBg : undefined,
        color: active ? navTokens.selectedColor : antdScalars.colorText,
      },
      label: {
        fontSize: antdScalars.fontSize,
        fontWeight: active ? 600 : 400,
        color: active ? navTokens.selectedColor : undefined,
      },
      section: {
        color: active
          ? navTokens.indicatorColor
          : antdScalars.colorTextSecondary,
      },
    }),
  }),
  Menubar: Menubar.extend({
    styles: {
      target: { borderRadius: antdScalars.borderRadiusSM },
    },
  }),
  Stepper: Stepper.extend({
    defaultProps: { size: "sm", iconSize: antdScalars.controlHeight },
    styles: {
      stepDescription: { color: antdScalars.colorTextDescription },
    },
  }),
  Tree: Tree.extend({
    defaultProps: { levelOffset: "lg" },
  }),
  Toolbar: Toolbar.extend({
    defaultProps: { size: "sm", radius: "md" },
  }),
  Splitter: Splitter.extend({
    defaultProps: {
      lineSize: 1,
      handleColor: antdScalars.colorBorderSecondary,
    },
  }),
};
