import { Suspense } from "react";
import { PortfolioView } from "@/components/PortfolioView";

async function PortfolioLoader({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  return <PortfolioView username={username} />;
}

export default function PortfolioPage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-5xl p-8">
          <div className="h-64 animate-pulse rounded-2xl bg-slate-200 dark:bg-slate-800" />
        </div>
      }
    >
      <PortfolioLoader params={params} />
    </Suspense>
  );
}
