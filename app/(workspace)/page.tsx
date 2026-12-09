import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ProjectOverview } from "@/modules/projects/components/project-overview";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Overview");
  return { title: t("title") };
}

export default function Page() {
  return <ProjectOverview />;
}
