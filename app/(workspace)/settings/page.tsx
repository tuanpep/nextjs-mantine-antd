import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { ProjectSettings } from "@/modules/projects/components/project-settings";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Settings");
  return { title: t("title") };
}

export default function Page() {
  return (
    <Suspense>
      <ProjectSettings />
    </Suspense>
  );
}
