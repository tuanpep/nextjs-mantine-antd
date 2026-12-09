"use client";

import { MantineProvider } from "@mantine/core";
import { type QueryClient, QueryClientProvider } from "@tanstack/react-query";
import NextTopLoader from "nextjs-toploader";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";

import { getQueryClient } from "@/lib/query/get-query-client";
import { PortalProvider } from "@/modules/portal/provider";
import { ANTD_COLOR_PRIMARY, cssVariablesResolver, theme } from "@/theme";

/** Theme and data providers shared by the app and tests. */
export function BaseProviders({
  children,
  queryClient,
}: {
  children: ReactNode;
  queryClient: QueryClient;
}) {
  return (
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      forceColorScheme="light"
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </MantineProvider>
  );
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <BaseProviders queryClient={getQueryClient()}>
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
