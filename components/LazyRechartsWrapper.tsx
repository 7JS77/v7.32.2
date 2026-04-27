/**
 * components/LazyRechartsWrapper.tsx — v7.32
 * AUDIT FIX: Recharts SSR causes CLS. Wrap with next/dynamic ssr:false.
 * Usage: replace <CommodityChart> with <LazyCommodityChart> in MarketsPageClient.
 */
"use client";
import dynamic from "next/dynamic";
import type { CommodityChartProps } from "./CommodityChart";

function ChartLoadingSkeleton() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border-subtle bg-ink p-5 animate-pulse" style={{ minHeight: "340px" }} aria-label="Loading chart…" role="status">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="h-4 w-32 rounded bg-ink-3" />
          <div className="h-7 w-28 rounded bg-ink-3" />
        </div>
        <div className="flex gap-1">{[1,2,3,4].map(i => <div key={i} className="h-8 w-10 rounded-md bg-ink-3" />)}</div>
      </div>
      <div className="flex-1 rounded-lg bg-ink-3/60" style={{ minHeight: "240px" }} />
    </div>
  );
}

export const LazyCommodityChart = dynamic<CommodityChartProps>(
  () => import("./CommodityChart").then(m => m.CommodityChart),
  { ssr: false, loading: ChartLoadingSkeleton }
);

export default LazyCommodityChart;
