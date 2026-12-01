import {
  Alert,
  Avatar,
  Card,
  DataList,
  Divider,
  Indicator,
  Loader,
  Notification,
  Progress,
  Skeleton,
  ThemeIcon,
  Timeline,
} from "@mantine/core";

import { antdScalars } from "./antd-tokens";

/** Ant-inspired defaults, without overriding per-instance colors or variants. */
export const displayComponents = {
  Card: Card.extend({
    defaultProps: {
      withBorder: true,
      radius: "lg",
      shadow: "xs",
      padding: antdScalars.paddingLG,
    },
  }),
  Alert: Alert.extend({
    defaultProps: { radius: "lg" },
    styles: {
      root: {
        padding: `${antdScalars.paddingXS}px ${antdScalars.paddingSM}px`,
      },
      label: { fontSize: antdScalars.fontSize, fontWeight: 600 },
      message: {
        fontSize: antdScalars.fontSize,
        lineHeight: antdScalars.lineHeight,
      },
    },
  }),
  Notification: Notification.extend({
    defaultProps: { radius: "lg", withBorder: false },
    styles: {
      root: { boxShadow: antdScalars.boxShadowSecondary },
      title: { fontSize: antdScalars.fontSizeLG, fontWeight: 600 },
      description: {
        fontSize: antdScalars.fontSize,
        lineHeight: antdScalars.lineHeight,
      },
    },
  }),
  Avatar: Avatar.extend({ defaultProps: { radius: "xl", size: 32 } }),
  ThemeIcon: ThemeIcon.extend({
    defaultProps: { size: antdScalars.controlHeight, variant: "light" },
  }),
  Indicator: Indicator.extend({ defaultProps: { color: "red" } }),
  Progress: Progress.extend({ defaultProps: { size: 8, radius: "xl" } }),
  Skeleton: Skeleton.extend({ defaultProps: { radius: "sm" } }),
  Loader: Loader.extend({ defaultProps: { size: "sm" } }),
  Divider: Divider.extend({
    defaultProps: { color: antdScalars.colorBorderSecondary },
  }),
  DataList: DataList.extend({
    styles: {
      itemLabel: { color: antdScalars.colorTextSecondary },
    },
  }),
  Timeline: Timeline.extend({
    defaultProps: { bulletSize: 10, lineWidth: 2 },
    styles: { itemTitle: { fontWeight: 600 } },
  }),
};
