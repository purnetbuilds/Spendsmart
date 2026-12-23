"use client";

import { useState } from "react";
import { Star, Award, ShieldCheck } from "lucide-react";
import { PlanCard } from "@/components/shared/plan-card";
import { PLANS } from "@/lib/data/plans";
import { USER } from "@/lib/data/user";
import { useToday } from "@/hooks/use-today";
import { planNow } from "@/lib/utils/money";

export function PlansTab() {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const today = useToday();
  if (!today) return null;

  const made = PLANS.reduce((sum, p) => sum + planNow(p, today).paid, 0);
  const late = PLANS.reduce((sum, p) => sum + p.latePayments.length, 0);

  return (
    <div>
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-2 mb-3.5">
        {/* Credit score */}
        <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-4">
          <div className="flex items-center gap-1 mb-1.5">
            <Star size={13} className="text-warn-400 fill-warn-400" />
            <span className="font-body text-[11px] text-white/60 uppercase tracking-wider">Score</span>
          </div>
          <p className="font-display font-bold text-[22px] text-white leading-none">
            {USER.creditScore}
          </p>
          <p className={`font-body text-[11px] mt-1 ${USER.scoreChange < 0 ? "text-ora-400" : "text-pri-400"}`}>
            {USER.scoreChange < 0 ? "Down" : "Up"} {Math.abs(USER.scoreChange)} this month
          </p>
        </div>

        {/* Payment record */}
        <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-4">
          <div className="flex items-center gap-1 mb-1.5">
            <Award size={13} className="text-pri-400" />
            <span className="font-body text-[11px] text-white/60 uppercase tracking-wider">On time</span>
          </div>
          <p className="font-display font-bold text-[22px] text-white leading-none">
            {made - late} of {made}
          </p>
          <p className={`font-body text-[11px] mt-1 ${late ? "text-ora-400" : "text-pri-400"}`}>
            {late ? `${late} late ${late === 1 ? "payment" : "payments"}` : "No late payments"}
          </p>
        </div>
      </div>

      {/* Plan cards */}
      <div className="mb-2">
        {PLANS.map((p) => (
          <PlanCard
            key={p.id}
            plan={p}
            today={today}
            expanded={expandedId === p.id}
            onToggle={() => setExpandedId(expandedId === p.id ? null : p.id)}
          />
        ))}
      </div>

      {/* Ethical commitment banner */}
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-4 mt-2">
        <div className="flex items-center gap-2 mb-1.5">
          <ShieldCheck size={15} className="text-pri-400 flex-shrink-0" />
          <span className="font-display font-semibold text-[13px] text-white/70">
            Our commitment
          </span>
        </div>
        <p className="font-body text-[12px] text-white/60 leading-relaxed">
          Costs shown upfront. If a new EMI doesn&apos;t fit your month, we&apos;ll tell you.
        </p>
      </div>
    </div>
  );
}
