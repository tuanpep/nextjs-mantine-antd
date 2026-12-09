import { QueryClient } from "@tanstack/react-query";
import { render as testingLibraryRender } from "@testing-library/react";
import { type AbstractIntlMessages, NextIntlClientProvider } from "next-intl";
import {
  NuqsTestingAdapter,
  type OnUrlUpdateFunction,
} from "nuqs/adapters/testing";
import type { ReactNode } from "react";

import { BaseProviders } from "@/app/providers";
import en from "@/messages/en.json";
import type { Deployment } from "@/modules/deployments/lib/state";
import { PortalProvider } from "@/modules/portal/provider";

type RenderOptions = {
  locale?: string;
  messages?: AbstractIntlMessages;
  /** Initial query string, e.g. `"?q=nimbus"`. */
  searchParams?: string;
  onUrlUpdate?: OnUrlUpdateFunction;
  /** Portal seed; defaults to the deployment fixtures. */
  deployments?: readonly Deployment[];
};

export function render(
  ui: ReactNode,
  {
    locale = "en",
    messages = en,
    searchParams,
    onUrlUpdate,
    deployments,
  }: RenderOptions = {},
) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
    },
  });

  return testingLibraryRender(ui, {
    wrapper: ({ children }) => (
      <NextIntlClientProvider
        locale={locale}
        messages={messages}
        timeZone="UTC"
      >
        <BaseProviders queryClient={queryClient}>
          <NuqsTestingAdapter
            searchParams={searchParams}
            onUrlUpdate={onUrlUpdate}
            hasMemory
          >
            <PortalProvider deployments={deployments}>
              {children}
            </PortalProvider>
          </NuqsTestingAdapter>
        </BaseProviders>
      </NextIntlClientProvider>
    ),
  });
}
