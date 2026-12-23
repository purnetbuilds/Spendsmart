"use client";

import Link from "next/link";
import { Jacket } from "@/components/passbook/jacket";
import { MonthBars } from "@/components/passbook/month-bars";
import { useToday } from "@/hooks/use-today";
import { totalBudget, totalSpent } from "@/lib/data/categories";
import { HALVE_EATING_OUT } from "@/lib/data/summary";
import { MONTHLY_TREND } from "@/lib/data/trends";
import { formatINR } from "@/lib/utils/format";
import { monthName } from "@/lib/utils/money";

export function TrendsTab() {
  const today = useToday();
  if (!today) return null;

  const monthsOver = MONTHLY_TREND.filter((t) => t.spent > t.budget).length;
  const afterCut = totalSpent - HALVE_EATING_OUT;
  const next = monthName(today, 1);

  return (
    <>
      <Jacket title={`Over budget in ${monthsOver} of ${MONTHLY_TREND.length} months`}>
        <p>The line on each bar is your {formatINR(totalBudget)} budget.</p>
      </Jacket>
      <section className="px-5 pt-6">
        <h2 className="sr-only">Spending month by month</h2>
        <MonthBars
          label="Spending month by month"
          limit={totalBudget}
          rows={MONTHLY_TREND.map((t) => ({
            month: monthName(today, t.offset, "short"),
            amount: t.spent,
            over: t.spent > t.budget,
          }))}
        />
      </section>
      <section className="px-5 pt-9 pb-7">
        <h2 className="text-title font-bold text-balance">Halve eating out in {next}</h2>
        <p className="mt-2 text-mut">
          That brings {next} to <strong className="text-ink">{formatINR(afterCut)}</strong>
          {afterCut <= totalBudget ? ", back under your budget." : "."}
        </p>
        <Link href="/advisor?ask=eating" className="btn mt-4">
          Show me how
        </Link>
      </section>
    </>
  );
}
