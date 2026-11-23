import type { ReactNode } from "react";

import { ShowcaseLayout } from "@/modules/ui/components/showcase-layout";

export default function Layout({ children }: { children: ReactNode }) {
  return <ShowcaseLayout>{children}</ShowcaseLayout>;
}
