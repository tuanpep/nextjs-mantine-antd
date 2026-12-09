import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { EvaluationWizard } from "@/modules/evaluations/components/evaluation-wizard";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Evaluations.wizard");
  return { title: t("title") };
}

export default function Page() {
  return (
    <Suspense>
      <EvaluationWizard />
    </Suspense>
  );
}
