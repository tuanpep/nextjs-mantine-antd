import { DEFAULT_THEME, mergeMantineTheme } from "@mantine/core";
import { expect, test } from "vitest";

import {
  ANTD_COLOR_PRIMARY,
  ANTD_COLOR_SUCCESS,
  ANTD_PRIMARY_SHADE,
  antdScalars,
} from "./antd-tokens";
import { cssVariablesResolver, theme } from "./theme";

test("uses Ant Design default tokens", () => {
  const resolved = mergeMantineTheme(DEFAULT_THEME, theme);

  expect(resolved.primaryColor).toBe("blue");
  expect(resolved.primaryShade).toBe(ANTD_PRIMARY_SHADE);
  expect(resolved.defaultRadius).toBe("md");
  expect(resolved.autoContrast).toBe(true);
  expect(resolved.fontFamily).toContain("-apple-system");
  expect(resolved.fontFamily).toContain("Segoe UI");
  expect(resolved.colors.blue[ANTD_PRIMARY_SHADE]).toBe(ANTD_COLOR_PRIMARY);
  expect(resolved.colors.blue[0]).toBe("#e6f4ff");
  expect(resolved.colors.blue[9]).toBe("#001d66");
  expect(resolved.colors.green[ANTD_PRIMARY_SHADE]).toBe(ANTD_COLOR_SUCCESS);
  expect(resolved.colors.green[9]).toBe("#092b00");
  expect(resolved.colors.red[4]).toBe("#ff4d4f");
  expect(antdScalars.colorBgLayout).toBe("#f5f5f5");
  expect(antdScalars.colorBgContainer).toBe("#ffffff");
  expect(antdScalars.colorBgElevated).toBe("#ffffff");
  expect(resolved.shadows.xs).toBe(antdScalars.boxShadowTertiary);
  expect(resolved.shadows.sm).toBe(antdScalars.boxShadowTertiary);
  expect(resolved.radius.md).toBe(`${antdScalars.borderRadius}px`);
  expect(resolved.shadows.md).toBe(antdScalars.boxShadowSecondary);
  expect(resolved.shadows.lg).toBe(antdScalars.boxShadowSecondary);
  expect(theme.components?.Input?.defaultProps?.size).toBe("sm");
  expect(theme.components?.Button?.defaultProps?.size).toBe("sm");
  expect(theme.components?.Button?.defaultProps?.variant).toBe("default");
});

test("maps popup chrome to Ant elevation", () => {
  const menuDefaults = theme.components?.Menu?.defaultProps as
    { shadow?: string; radius?: string; zIndex?: number } | undefined;

  expect(menuDefaults).toMatchObject({
    shadow: "md",
    radius: "lg",
    zIndex: 1400,
  });

  const selectDefaults = theme.components?.Select?.defaultProps as
    | {
        comboboxProps?: {
          shadow?: string;
          radius?: string;
          withinPortal?: boolean;
        };
      }
    | undefined;

  expect(selectDefaults?.comboboxProps).toMatchObject({
    withinPortal: true,
    shadow: "md",
    radius: "lg",
  });
});

test("styles line tabs and table headers like Ant", () => {
  const tabsDefaults = theme.components?.Tabs?.defaultProps as
    { variant?: string; radius?: number; color?: string } | undefined;

  expect(tabsDefaults).toMatchObject({
    variant: "default",
    radius: 0,
    color: "blue",
  });

  const tableStyles = theme.components?.Table?.styles as
    { th?: { fontWeight?: number; fontSize?: string } } | undefined;

  expect(tableStyles?.th?.fontWeight).toBe(600);
  expect(tableStyles?.th?.fontSize).toBe(`${antdScalars.fontSize}px`);
});

test("resolves light text, borders, and 32px controls", () => {
  const variables = cssVariablesResolver(DEFAULT_THEME);

  expect(variables.variables["--antd-control-height"]).toBe("32px");
  expect(variables.variables["--antd-control-height-sm"]).toBe("24px");
  expect(variables.variables["--antd-control-height-lg"]).toBe("40px");
  expect(variables.light["--mantine-color-body"]).toBe("#f5f5f5");
  expect(variables.light["--mantine-color-text"]).toBe("rgba(0, 0, 0, 0.88)");
  expect(variables.light["--mantine-color-anchor"]).toBe(ANTD_COLOR_PRIMARY);
  expect(variables.light["--mantine-color-default-border"]).toBe("#d9d9d9");
  expect(variables.variables["--antd-input-focus-border"]).toBe(ANTD_COLOR_PRIMARY);
  expect(variables.variables["--antd-tab-selected-color"]).toBe(ANTD_COLOR_PRIMARY);
});
