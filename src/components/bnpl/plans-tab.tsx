"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { Jacket } from "@/components/passbook/jacket";
import { PlanRow } from "@/components/bnpl/plan-row";
import { PLANS } from "@/lib/data/plans";
import { SCHEDULE, TOTAL_EMI } from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { useToday } from "@/hooks/use-today";
import { formatINR } from "@/lib/utils/format";
import { monthName, planNow } from "@/lib/utils/money";

export function PlansTab({ onOpenScore }: { onOpenScore: () => void }) {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const today = useToday();
  if (!today) return null;

  const made = PLANS.reduce((sum, p) => sum + planNow(p, today).paid, 0);
  const late = PLANS.reduce((sum, p) => sum + p.latePayments.length, 0);

  return (
    <>
      <Jacket lead="EMIs this month" title={formatINR(TOTAL_EMI)}>
        <p>Your last payment is in {monthName(today, SCHEDULE.length - 1)}, if you don&apos;t add another.</p>
      </Jacket>

      <ul>
        {PLANS.map((p) => (
          <PlanRow
            key={p.id}
            plan={p}
            today={today}
            expanded={expandedId === p.id}
            onToggle={() => setExpandedId(expandedId === p.id ? null : p.id)}
          />
        ))}
      </ul>

      <section className="px-5 pt-8 pb-7">
        <h2 className="text-head font-bold mb-2">Your record</h2>
        <div className="py-3 flex justify-between gap-3 border-t border-line">
          <span>Paid on time</span>
          <span className="font-bold">
            {made - late} of {made}
          </span>
        </div>
        <button onClick={onOpenScore} className="w-full py-3 flex items-center gap-2 text-left border-y border-line">
          <span className="flex-1">Credit score</span>
          <span className="text-note text-mut">
            {USER.scoreChange < 0 ? "down" : "up"} {Math.abs(USER.scoreChange)} this month
          </span>
          <span className="font-bold">{USER.creditScore}</span>
          <ChevronRight size={18} className="text-mut" />
        </button>
        <p className="mt-4 text-note text-mut">
          We show costs upfront. If a new EMI doesn&apos;t fit your month, we&apos;ll tell you.
        </p>
      </section>
    </>
  );
}
