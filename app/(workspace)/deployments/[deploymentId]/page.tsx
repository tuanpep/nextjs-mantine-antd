import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { DeploymentDetail } from "@/modules/deployments/components/deployment-detail";

type Params = Promise<{ deploymentId: string }>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Deployments");
  return { title: t("title") };
}

/** Deployments live in the session portal, so unknown ids are handled by the screen. */
export default function Page({ params }: { params: Params }) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Params }) {
  const { deploymentId } = await params;
  return <DeploymentDetail deploymentId={deploymentId} />;
}
