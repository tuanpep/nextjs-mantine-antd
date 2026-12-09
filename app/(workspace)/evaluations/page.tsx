import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { EvaluationList } from "@/modules/evaluations/components/evaluation-list";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Evaluations");
  return { title: t("title") };
}

export default function Page() {
  return (
    <Suspense>
      <EvaluationList />
    </Suspense>
  );
}
