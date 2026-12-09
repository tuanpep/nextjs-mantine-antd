import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { EvaluationDetail } from "@/modules/evaluations/components/evaluation-detail";

type Params = Promise<{ evaluationId: string }>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Evaluations");
  return { title: t("title") };
}

/** Runs live in the session portal, so unknown ids are handled by the screen. */
export default function Page({ params }: { params: Params }) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Params }) {
  const { evaluationId } = await params;
  return <EvaluationDetail evaluationId={evaluationId} />;
}
