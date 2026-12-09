import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ModelDetail } from "@/modules/models/components/model-detail";
import { modelFixtures } from "@/modules/models/lib/fixtures";
import { findModel } from "@/modules/models/lib/state";

type Params = Promise<{ modelId: string }>;

export function generateStaticParams() {
  return modelFixtures.map((model) => ({ modelId: model.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { modelId } = await params;
  return { title: findModel(modelFixtures, modelId)?.name };
}

export default function Page({ params }: { params: Params }) {
  return (
    <Suspense>
      <Content params={params} />
    </Suspense>
  );
}

async function Content({ params }: { params: Params }) {
  const { modelId } = await params;
  if (!findModel(modelFixtures, modelId)) notFound();
  return <ModelDetail modelId={modelId} />;
}
