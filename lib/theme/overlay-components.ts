import {
  ActionBar,
  AppShell,
  Combobox,
  Dialog,
  Drawer,
  HoverCard,
  Menu,
  Modal,
  Popover,
  Tooltip,
  Tour,
} from "@mantine/core";

import { antdComponentTokens, antdScalars } from "./antd-tokens";
import {
  dropdownZIndex,
  elevatedDropdownPanelStyles,
  elevatedDropdownProps,
} from "./dropdown";

const OVERLAY_Z_INDEX = {
  modal: 1300,
  menu: dropdownZIndex,
  popover: dropdownZIndex,
  stackedModal: 1500,
  tooltip: 1600,
  notification: 1700,
} as const;

/** Ant elevated panels use `borderRadiusLG` (theme `lg`). */
export const elevatedRadius = "lg" as const;
/** Theme shadow key mapped to Ant `boxShadowSecondary`. */
const elevatedShadow = "md" as const;
export const defaultControlSize = "sm" as const;

const tooltipPanelStyles = {
  tooltip: {
    fontSize: `${antdScalars.fontSize}px`,
    padding: `${antdScalars.paddingXS - 2}px ${antdScalars.paddingXS}px`,
    boxShadow: antdScalars.boxShadowSecondary,
  },
} as const;

const { Modal: modalTokens } = antdComponentTokens;

/** Modals, drawers, dropdowns, tooltips, and the app shell frame. */
export const overlayComponents = {
  Modal: Modal.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.modal,
      radius: "xl",
      centered: true,
      size: 520,
      padding: modalTokens.paddingInline,
      overlayProps: {
        backgroundOpacity: 0.45,
        blur: 0,
      },
    },
    styles: {
      content: {
        backgroundColor: modalTokens.contentBg,
        boxShadow: antdScalars.boxShadowCard,
      },
      header: {
        backgroundColor: modalTokens.contentBg,
        minHeight: "auto",
        paddingTop: modalTokens.paddingBlock,
        paddingBottom: modalTokens.headerMarginBottom,
        paddingInline: modalTokens.paddingInline,
      },
      title: {
        fontSize: modalTokens.titleFontSize,
        fontWeight: 600,
      },
      body: { paddingTop: 0, paddingBottom: modalTokens.paddingBlock },
    },
  }),
  Drawer: Drawer.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.modal,
      withinPortal: true,
      radius: 0,
      offset: 0,
      padding: "lg",
      overlayProps: {
        backgroundOpacity: 0.45,
        blur: 0,
      },
    },
    styles: {
      header: {
        backgroundColor: antdScalars.colorBgContainer,
        borderBottom: `1px solid ${antdScalars.colorBorderSecondary}`,
        minHeight: "auto",
        paddingBlock: antdScalars.padding,
      },
      title: {
        fontSize: modalTokens.titleFontSize,
        fontWeight: 600,
      },
    },
  }),
  Combobox: Combobox.extend({
    defaultProps: {
      withinPortal: true,
      ...elevatedDropdownProps,
      zIndex: OVERLAY_Z_INDEX.popover,
      dropdownPadding: antdScalars.paddingXXS,
      size: defaultControlSize,
    },
    styles: elevatedDropdownPanelStyles,
  }),
  Menu: Menu.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.menu,
      ...elevatedDropdownProps,
    },
    styles: {
      ...elevatedDropdownPanelStyles,
      item: {
        fontSize: `${antdScalars.fontSize}px`,
        borderRadius: `${antdScalars.borderRadiusSM}px`,
        minHeight: antdScalars.controlHeight,
        "--menu-item-hover": antdScalars.controlItemBgHover,
      },
      label: {
        fontSize: `${antdScalars.fontSizeSM}px`,
        color: antdScalars.colorTextDescription,
      },
      divider: {
        borderColor: antdScalars.colorBorderSecondary,
        marginTop: antdScalars.paddingXXS,
        marginBottom: antdScalars.paddingXXS,
      },
    },
  }),
  Popover: Popover.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.popover,
      ...elevatedDropdownProps,
      radius: elevatedRadius,
    },
    styles: {
      dropdown: {
        ...elevatedDropdownPanelStyles.dropdown,
        padding: antdScalars.paddingSM,
        borderRadius: antdScalars.borderRadiusLG,
      },
    },
  }),
  HoverCard: HoverCard.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.popover,
      ...elevatedDropdownProps,
      radius: elevatedRadius,
    },
  }),
  Dialog: Dialog.extend({
    defaultProps: {
      radius: elevatedRadius,
      shadow: elevatedShadow,
      p: "md",
    },
  }),
  Tour: Tour.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.tooltip,
      overlayColor: antdScalars.colorBgMask,
      tooltipShadow: elevatedShadow,
    },
    styles: {
      tooltip: {
        backgroundColor: antdScalars.colorBgElevated,
        borderRadius: antdScalars.borderRadiusLG,
      },
      title: { fontSize: antdScalars.fontSizeLG, fontWeight: 600 },
    },
  }),
  ActionBar: ActionBar.extend({
    defaultProps: { radius: elevatedRadius, shadow: elevatedShadow },
  }),
  Tooltip: Tooltip.extend({
    defaultProps: {
      zIndex: OVERLAY_Z_INDEX.tooltip,
      openDelay: 100,
      closeDelay: 100,
      offset: 4,
      radius: "md",
      withArrow: true,
      color: antdScalars.colorBgSpotlight,
      transitionProps: elevatedDropdownProps.transitionProps,
      events: { hover: true, focus: true, touch: false },
    },
    styles: {
      tooltip: {
        ...tooltipPanelStyles.tooltip,
        maxWidth: 250,
      },
    },
  }),
  AppShell: AppShell.extend({
    styles: {
      header: {
        backgroundColor: antdScalars.colorBgContainer,
        borderBottom: `1px solid ${antdScalars.colorBorderSecondary}`,
      },
      navbar: {
        backgroundColor: antdScalars.colorBgContainer,
        borderRight: `1px solid ${antdScalars.colorBorderSecondary}`,
      },
      main: {
        backgroundColor: antdScalars.colorBgContainer,
      },
    },
  }),
};
