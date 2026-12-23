"use client";

import Link from "next/link";
import { TrendLine } from "@/components/charts/trend-line";
import { useToday } from "@/hooks/use-today";
import { totalBudget, totalSpent } from "@/lib/data/categories";
import { HALVE_EATING_OUT } from "@/lib/data/summary";
import { MONTHLY_TREND } from "@/lib/data/trends";
import { formatINR } from "@/lib/utils/format";
import { monthName } from "@/lib/utils/money";

export function TrendsTab() {
  const today = useToday();
  if (!today) return null;

  const data = MONTHLY_TREND.map((t) => ({
    m: monthName(today, t.offset, "short"),
    spent: t.spent,
    budget: t.budget,
  }));
  const monthsOver = MONTHLY_TREND.filter((t) => t.spent > t.budget).length;
  const afterCut = totalSpent - HALVE_EATING_OUT;

  return (
    <div>
      <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-3.5 mb-3.5">
        <p className="font-display font-semibold text-[13px] text-white/70 mb-3">
          Spending vs Budget (6 months)
        </p>
        <TrendLine data={data} />
      </div>
      <div className="rounded-xl border border-pri-500/30 bg-pri-500/10 p-4">
        <p className="font-display font-semibold text-[15px] text-white">
          Over budget in {monthsOver} of the last {MONTHLY_TREND.length} months
        </p>
        <p className="font-body text-[13px] text-white/70 mt-1">
          Halving eating out would bring {monthName(today, 1)} to {formatINR(afterCut)}
          {afterCut <= totalBudget ? `, under your ${formatINR(totalBudget)} budget.` : "."}
        </p>
        <Link
          href="/advisor?ask=eating"
          className="mt-3.5 flex items-center justify-center min-h-11 rounded-lg bg-pri-500 text-n-950 font-display font-bold text-[14px]"
        >
          Show me how
        </Link>
      </div>
    </div>
  );
}
