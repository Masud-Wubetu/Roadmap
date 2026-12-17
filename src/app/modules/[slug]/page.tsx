import { Suspense } from "react";
import { ModuleWorkspace } from "@/components/ModuleWorkspace";

async function ModuleLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ModuleWorkspace slug={slug} />;
}

export default function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl p-6">
          <div className="h-96 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      }
    >
      <ModuleLoader params={params} />
    </Suspense>
  );
}
