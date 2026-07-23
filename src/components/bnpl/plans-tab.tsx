"use client";

import { useState } from "react";
import { Zap, Award, ShieldCheck } from "lucide-react";
import { PlanCard } from "@/components/shared/plan-card";
import { PLANS } from "@/lib/data/plans";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";

export function PlansTab() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const totalOutstanding = Math.round(
    PLANS.reduce((s, p) => s + p.principal * ((p.tenure - p.paid) / p.tenure), 0)
  );
  const totalInterestSaved = PLANS.reduce((s, p) => s + (p.interestSaved ?? 0), 0);

  return (
    <div>
      {/* Stats row */}
      <div className="grid grid-cols-2 gap-2 mb-3.5">
        {/* Total outstanding */}
        <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-4">
          <div className="flex items-center gap-1 mb-1.5">
            <Award size={13} className="text-pri-400" />
            <span className="font-body text-[11px] text-white/35 uppercase tracking-wider">Outstanding</span>
          </div>
          <p className="font-display font-bold text-[22px] text-white leading-none">
            {formatINR(totalOutstanding)}
          </p>
          <p className="font-body text-[10px] text-white/35 mt-1">
            across {PLANS.length} plans
          </p>
        </div>

        {/* Interest saved */}
        <div className="rounded-xl border border-pri-500/20 bg-pri-500/10 p-4">
          <div className="flex items-center gap-1 mb-1.5">
            <Zap size={13} className="text-pri-400" />
            <span className="font-body text-[11px] text-white/35 uppercase tracking-wider">Saved</span>
          </div>
          <p className="font-display font-bold text-[22px] text-white leading-none">
            {formatINR(totalInterestSaved)}
          </p>
          <p className="font-body text-[10px] text-pri-400 mt-1">
            interest avoided
          </p>
        </div>
      </div>

      {/* Plan cards */}
      <div className="mb-2">
        {PLANS.map((p) => (
          <PlanCard
            key={p.id}
            plan={p}
            expanded={expandedId === p.id}
            onToggle={() => setExpandedId(expandedId === p.id ? null : p.id)}
          />
        ))}
      </div>

      {/* EMI-to-income health */}
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-4 mb-2">
        <div className="flex justify-between items-center mb-2">
          <p className="font-body text-[11px] text-white/40">EMI burden</p>
          <p className="font-body text-[11px] text-white/40">
            {Math.round((PLANS.reduce((s, p) => s + p.monthlyEMI, 0) / USER.income) * 100)}% of income
          </p>
        </div>
        <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
          <div
            className="h-full rounded-full bg-pri-500 transition-all"
            style={{
              width: `${Math.min(
                Math.round((PLANS.reduce((s, p) => s + p.monthlyEMI, 0) / USER.income) * 100),
                100
              )}%`,
            }}
          />
        </div>
      </div>

      {/* Ethical commitment banner */}
      <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-4 mt-2">
        <div className="flex items-center gap-2 mb-1.5">
          <ShieldCheck size={15} className="text-pri-400 flex-shrink-0" />
          <span className="font-display font-semibold text-[13px] text-white/70">
            Our commitment
          </span>
        </div>
        <p className="font-body text-[12px] text-white/35 leading-relaxed">
          All fees shown upfront. We&apos;ll never encourage borrowing more than you can repay.
        </p>
      </div>
    </div>
  );
}
