"use client";

import { useContext } from "react";

import { PortalContext, type PortalValue } from "./context";

export function usePortal(): PortalValue {
  const value = useContext(PortalContext);
  if (!value) {
    throw new Error("usePortal must be used inside PortalProvider");
  }
  return value;
}
