import type { ReactNode } from "react";

import { ConsoleShell } from "@/modules/projects/components/console-shell";

export default function Layout({ children }: { children: ReactNode }) {
  return <ConsoleShell>{children}</ConsoleShell>;
}
