"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BalanceLedger } from "@/components/passbook/balance-ledger";
import { EmiSteps } from "@/components/passbook/emi-steps";
import { Jacket } from "@/components/passbook/jacket";
import { useToday } from "@/hooks/use-today";
import { totalSpent } from "@/lib/data/categories";
import { PLANS } from "@/lib/data/plans";
import {
  COVERED_MONTH,
  EASIER_MONTH,
  MAX_TRIM,
  MONTH_LEDGER,
  NEXT_SHORTFALL,
  SCHEDULE,
  SHORTFALL,
} from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";
import { daysUntil, monthName, planNow } from "@/lib/utils/money";

export default function HomePage() {
  const today = useToday();

  return (
    <>
      <Jacket
        lead={SHORTFALL > 0 ? "You're short this month by" : "Left over this month"}
        title={formatINR(Math.abs(SHORTFALL))}
      >
        {/* Holds its height, so the page doesn't jump when the date arrives. */}
        <div className="-mb-4 min-h-[49px] border-t border-on-jacket/25">{today && <NextPayment today={today} />}</div>
      </Jacket>
      <BalanceLedger entries={MONTH_LEDGER} caption="This month's money, with what is left after each row" />
      {today && (
        <>
          <NextStep month={monthName(today, 1)} />
          <WhenItEases today={today} />
        </>
      )}
    </>
  );
}

function NextPayment({ today }: { today: Date }) {
  const next = PLANS.flatMap((plan) => {
    const date = planNow(plan, today).nextDue;
    return date ? [{ plan, date }] : [];
  }).sort((a, b) => a.date.getTime() - b.date.getTime())[0];
  if (!next) return null;

  const days = daysUntil(next.date, today);
  const date = next.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  const when = days === 0 ? "today" : days === 1 ? "tomorrow" : `${date}, in ${days} days`;

  return (
    <Link href="/bnpl" className="min-h-12 pt-1 flex items-center justify-between gap-3 text-body text-on-jacket">
      <span>
        <strong>{formatINR(next.plan.monthlyEMI)}</strong> due {when}
        <span className="sr-only"> for {next.plan.product}</span>
      </span>
      <ChevronRight size={18} className="flex-shrink-0 text-on-jacket-mut" />
    </Link>
  );
}

function NextStep({ month }: { month: string }) {
  return (
    <section className="px-5 pt-7">
      <h2 className="text-title font-bold text-balance">In {month}, pause shopping and halve eating out</h2>
      <dl className="mt-3 flex gap-8">
        <div>
          <dt className="text-note text-mut">Gap if nothing changes</dt>
          <dd className="h-9 flex items-end text-head font-semibold text-mut">{formatINR(NEXT_SHORTFALL)}</dd>
        </div>
        <div>
          <dt className="text-note text-mut">If you do both</dt>
          <dd className="h-9 flex items-end text-[34px] leading-none font-bold">
            {formatINR(Math.max(0, NEXT_SHORTFALL - MAX_TRIM))}
          </dd>
        </div>
      </dl>
      <Link href="/advisor?ask=gap" className="btn mt-4">
        Show me how
      </Link>
    </section>
  );
}

function WhenItEases({ today }: { today: Date }) {
  const end = monthName(today, SCHEDULE.length - 1);

  return (
    <section className="px-5 pt-9 pb-7">
      <h2 className="text-title font-bold text-balance">
        {COVERED_MONTH > 0
          ? `From ${monthName(today, COVERED_MONTH)}, you stop running short`
          : `EMIs drop in ${monthName(today, EASIER_MONTH)}`}
      </h2>
      <p className="mt-2 text-mut text-pretty">
        EMIs drop to {formatINR(SCHEDULE[EASIER_MONTH])} a month, then end in {end}.
      </p>
      <EmiSteps
        steps={SCHEDULE.map((amount, i) => ({
          month: monthName(today, i, "short"),
          amount,
          short: totalSpent + amount > USER.income,
        }))}
      />
      <p className="mt-4 text-note text-mut">If you spend the same and don&apos;t add a new EMI.</p>
    </section>
  );
}
