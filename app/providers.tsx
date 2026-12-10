"use client";

import { MantineProvider } from "@mantine/core";
import { type QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NextTopLoader from "nextjs-toploader";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";

import type { Density } from "@/lib/appearance/config";
import { getQueryClient } from "@/lib/query/get-query-client";
import { PortalProvider } from "@/modules/portal/provider";
import {
  ANTD_COLOR_PRIMARY,
  createAppTheme,
  cssVariablesResolver,
} from "@/theme";

/** Theme and data providers shared by the app and tests. */
export function BaseProviders({
  children,
  queryClient,
  density = "compact",
}: {
  children: ReactNode;
  queryClient: QueryClient;
  density?: Density;
}) {
  return (
    <MantineProvider
      theme={createAppTheme(density)}
      cssVariablesResolver={cssVariablesResolver}
      defaultColorScheme="light"
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </MantineProvider>
  );
}

export function AppProviders({
  children,
  density,
}: {
  children: ReactNode;
  density: Density;
}) {
  return (
    <BaseProviders queryClient={getQueryClient()} density={density}>
      <NextTopLoader
        color={ANTD_COLOR_PRIMARY}
        height={2}
        shadow={false}
        showSpinner={false}
        showForHashAnchor={false}
      />
      <NuqsAdapter>
        <PortalProvider>{children}</PortalProvider>
      </NuqsAdapter>
    </BaseProviders>
  );
}
