import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { DeploymentList } from "@/modules/deployments/components/deployment-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Deployments");
  return { title: t("title") };
}

export default function Page() {
  return (
    <Suspense>
      <DeploymentList />
    </Suspense>
  );
}
