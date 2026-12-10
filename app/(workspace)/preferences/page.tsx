import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { getAppearance } from "@/lib/appearance/request";
import { PersonalSettings } from "@/modules/personal-settings/components/personal-settings";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("PersonalSettings");
  return { title: t("title") };
}

export default function Page() {
  return (
    <Suspense>
      <Content />
    </Suspense>
  );
}

async function Content() {
  return <PersonalSettings appearance={await getAppearance()} />;
}
