import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { ModelCatalog } from "@/modules/models/components/model-catalog";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Models");
  return { title: t("title") };
}

export default function Page() {
  return (
    <Suspense>
      <ModelCatalog />
    </Suspense>
  );
}
