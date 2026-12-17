import { Suspense } from "react";
import { SectionPageView } from "@/components/SectionPageView";

async function SectionLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <SectionPageView slug={slug} />;
}

export default function SectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl p-12">
          <div className="h-64 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/50" />
        </div>
      }
    >
      <SectionLoader params={params} />
    </Suspense>
  );
}

