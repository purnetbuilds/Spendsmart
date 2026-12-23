"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BalanceLedger } from "@/components/passbook/balance-ledger";
import { Jacket } from "@/components/passbook/jacket";
import { MonthBars } from "@/components/passbook/month-bars";
import { useToday } from "@/hooks/use-today";
import { PLANS } from "@/lib/data/plans";
import { EASIER_MONTH, MAX_TRIM, MONTH_LEDGER, NEXT_SHORTFALL, SCHEDULE, SHORTFALL } from "@/lib/data/summary";
import { formatINR } from "@/lib/utils/format";
import { daysUntil, monthName, planNow } from "@/lib/utils/money";

const dueIn = (days: number) => (days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`);

export default function HomePage() {
  const today = useToday();

  return (
    <>
      <Jacket
        lead={SHORTFALL > 0 ? "You're short this month by" : "Left over this month"}
        title={formatINR(Math.abs(SHORTFALL))}
      />
      <BalanceLedger entries={MONTH_LEDGER} caption="This month's money, with what is left after each row" />
      {today && <NextSteps today={today} />}
    </>
  );
}

function NextSteps({ today }: { today: Date }) {
  const next = monthName(today, 1);
  const nextDue = PLANS.flatMap((plan) => {
    const date = planNow(plan, today).nextDue;
    return date ? [{ plan, date }] : [];
  }).sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  return (
    <>
      <section className="px-5 pt-7">
        <h2 className="text-title font-bold text-balance">In {next}, pause shopping and halve eating out</h2>
        <p className="mt-2 text-mut">
          That takes {next}&apos;s gap from {formatINR(NEXT_SHORTFALL)} to{" "}
          <strong className="text-ink">{formatINR(Math.max(0, NEXT_SHORTFALL - MAX_TRIM))}</strong>.
        </p>
        <Link href="/advisor?ask=gap" className="btn mt-4">
          Show me how
        </Link>
      </section>

      <section className="px-5 pt-9">
        <h2 className="text-head font-bold mb-3 text-balance">
          EMIs drop in {monthName(today, EASIER_MONTH)}, end in {monthName(today, SCHEDULE.length - 1)}
        </h2>
        <MonthBars
          label="EMIs month by month"
          rows={SCHEDULE.map((amount, i) => ({ month: monthName(today, i, "short"), amount, over: i < EASIER_MONTH }))}
        />
        <p className="mt-3 text-note text-mut">If you don&apos;t add a new one.</p>
      </section>

      {nextDue && (
        <Link href="/bnpl" className="mx-5 mt-7 mb-7 py-3 flex items-center gap-3 border-y border-line">
          <span className="flex-1 min-w-0">
            <span className="block font-bold">
              {nextDue.plan.product} EMI
            </span>
            <span className="block text-note text-mut">
              Due {nextDue.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })},{" "}
              {dueIn(daysUntil(nextDue.date, today))}
            </span>
          </span>
          <span className="font-bold">{formatINR(nextDue.plan.monthlyEMI)}</span>
          <ChevronRight size={18} className="text-mut" />
        </Link>
      )}
    </>
  );
}
