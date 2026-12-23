"use client";

import Link from "next/link";
import { Calendar, ChevronRight, Sparkles } from "lucide-react";
import { HomeCatList } from "@/components/home/home-cat-list";
import { BorderBeam } from "@/components/ui/border-beam";
import { useToday } from "@/hooks/use-today";
import { totalBudget, totalSpent } from "@/lib/data/categories";
import { PLANS } from "@/lib/data/plans";
import { EASIER_MONTH, MAX_TRIM, NEXT_SHORTFALL, SCHEDULE, SHORTFALL, TOTAL_EMI } from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";
import { daysLeftInMonth, daysUntil, monthName, planNow } from "@/lib/utils/money";

const dueIn = (days: number) => (days === 0 ? "today" : days === 1 ? "tomorrow" : `in ${days} days`);

export default function HomePage() {
  const today = useToday();
  if (!today) return null;

  const budgetPct = Math.round((totalSpent / totalBudget) * 100);
  const daysLeft = daysLeftInMonth(today);
  const barColor =
    budgetPct >= 100 ? "bg-ora-500" : budgetPct >= 80 ? "bg-warn-400" : "bg-pri-500";

  const nextDue = PLANS.flatMap((plan) => {
    const date = planNow(plan, today).nextDue;
    return date ? [{ plan, date }] : [];
  }).sort((a, b) => a.date.getTime() - b.date.getTime())[0];

  return (
    <div className="px-4 py-4 pb-6">
      {/* A. This month's gap */}
      <section className="bg-[#161616] rounded-xl p-4 border border-white/[0.07] mb-3.5 animate-fade-up">
        <p className="font-body text-[13px] text-white/60">
          {SHORTFALL > 0 ? "This month you're short by" : "Left over this month"}
        </p>
        <p className={`font-display font-extrabold text-[38px] leading-tight tracking-tight ${SHORTFALL > 0 ? "text-ora-400" : "text-pri-400"}`}>
          {formatINR(Math.abs(SHORTFALL))}
        </p>
        <dl className="mt-2.5 space-y-1.5 font-body text-[13px]">
          {[
            ["Income", USER.income],
            ["Spending", totalSpent],
            ["EMIs", TOTAL_EMI],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between">
              <dt className="text-white/70">{label}</dt>
              <dd className="font-semibold text-white">{formatINR(Number(value))}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* B. One next step */}
      <section className="bg-pri-500/10 border border-pri-500/30 rounded-xl p-4 mb-3.5 animate-fade-up d1">
        <p className="font-body text-[12px] text-pri-400">Your next step</p>
        <h2 className="font-display font-semibold text-[16px] text-white mt-0.5">
          Pause shopping, halve eating out
        </h2>
        <p className="font-body text-[13px] text-white/70 mt-1">
          Do both in {monthName(today, 1)} and that month&apos;s gap drops from {formatINR(NEXT_SHORTFALL)} to{" "}
          {formatINR(Math.max(0, NEXT_SHORTFALL - MAX_TRIM))}.
        </p>
        <Link
          href="/advisor?ask=gap"
          className="mt-3.5 flex items-center justify-center min-h-11 rounded-lg bg-pri-500 text-n-950 font-display font-bold text-[14px] active:scale-[0.98] transition-transform"
        >
          Show me how
        </Link>
      </section>

      {/* C. When it ends */}
      <section className="bg-[#161616] rounded-xl p-4 border border-white/[0.07] mb-3.5 animate-fade-up d2">
        <h2 className="font-display font-semibold text-[16px] text-white">
          It gets easier in {monthName(today, EASIER_MONTH)}
        </h2>
        <p className="font-body text-[13px] text-white/70 mt-1">
          {`EMIs drop to ${formatINR(SCHEDULE[EASIER_MONTH])} if you don't add a new one. Last payment: ${monthName(today, SCHEDULE.length - 1)}.`}
        </p>
        <ol className="flex items-end gap-1.5 mt-4" aria-label="EMIs month by month">
          {SCHEDULE.map((emi, i) => (
            <li key={i} className="flex-1 min-w-0 text-center">
              <div
                className={`rounded ${i < EASIER_MONTH ? "bg-ora-400" : "bg-pri-400"}`}
                style={{ height: `${(emi / TOTAL_EMI) * 76}px` }}
              />
              <span className="block font-body text-[11px] text-white/60 mt-1.5">
                {monthName(today, i, "short")}
                <span className="sr-only">: {formatINR(emi)}</span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* D. Next payment */}
      {nextDue && (
        <Link
          href="/bnpl"
          className="bg-warn-500/10 border border-warn-500/20 rounded-xl flex items-center gap-3 p-3.5 mb-3.5 animate-fade-up d2"
        >
          <Calendar size={17} className="text-warn-400 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-display font-semibold text-[13px] text-white/90">
              Next: {formatINR(nextDue.plan.monthlyEMI)} due{" "}
              {nextDue.date.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
            </p>
            <p className="font-body text-[12px] text-white/60">
              {nextDue.plan.product} EMI · {dueIn(daysUntil(nextDue.date, today))}
            </p>
          </div>
          <ChevronRight size={14} className="text-white/60 flex-shrink-0" />
        </Link>
      )}

      {/* Budget gauge */}
      <div className="bg-[#161616] rounded-xl p-4 border border-white/[0.07] mb-3.5 animate-fade-up d3">
        <div className="flex items-center justify-between mb-3">
          <p className="font-display font-semibold text-[13px] text-white/70">Spending budget</p>
          <p className="font-body text-[11px] text-white/60">
            {budgetPct}% · {daysLeft === 0 ? "last day" : `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}
          </p>
        </div>
        <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${barColor}`}
            style={{ width: `${Math.min(budgetPct, 100)}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className="font-body text-[11px] text-white/60">{formatINR(totalSpent)} spent</span>
          <span className="font-body text-[11px] text-white/60">{formatINR(totalBudget)} budget</span>
        </div>
      </div>

      {/* E. Top categories */}
      <div className="mb-3.5 animate-fade-up d3">
        <div className="bg-[#161616] rounded-xl border border-white/[0.07] overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-widest">Top Categories</p>
            <Link
              href="/spend"
              className="font-body text-[11px] text-pri-400 flex items-center gap-0.5"
            >
              See all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="px-4 pb-2">
            <HomeCatList />
          </div>
        </div>
      </div>

      {/* F. Active BNPL Plans */}
      <div className="mb-3.5 animate-fade-up d4">
        <div className="bg-[#161616] rounded-xl border border-white/[0.07] overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <p className="font-body text-[10px] font-semibold text-white/60 uppercase tracking-widest">Active Plans</p>
            <Link
              href="/bnpl"
              className="font-body text-[11px] text-pri-400 flex items-center gap-0.5"
            >
              Manage <ChevronRight size={12} />
            </Link>
          </div>
          <div className="px-4 pb-3">
            {PLANS.map((p) => {
              const { remaining } = planNow(p, today);
              return (
              <div
                key={p.id}
                className="flex items-center gap-3 py-3 border-b border-white/[0.06] last:border-b-0"
              >
                <span className="text-lg leading-none">{p.emoji}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-medium text-[13px] text-white/85 truncate">
                    {p.product}
                  </p>
                  <p className="font-body text-[11px] text-white/60">
                    {remaining === 0 ? "Paid off this month" : `${remaining} ${remaining === 1 ? "payment" : "payments"} left`}
                  </p>
                </div>
                <p className="font-display font-semibold text-[13px] text-white/80 flex-shrink-0">
                  {formatINR(p.monthlyEMI)}
                </p>
              </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* G. Advisor link */}
      <Link
        href="/advisor"
        className="relative overflow-hidden bg-gradient-to-br from-pri-700 to-pri-800 rounded-xl flex items-center gap-3 p-4 text-white w-full animate-fade-up d4"
      >
        <BorderBeam size={100} duration={6} colorFrom="#34D399" colorTo="#818CF8" />
        <Sparkles size={18} className="flex-shrink-0 opacity-80" />
        <div className="flex-1">
          <p className="font-display font-semibold text-[14px]">Ask the advisor</p>
          <p className="font-body text-[11px] text-white/80">What to do about debt, spending and big buys</p>
        </div>
        <ChevronRight size={16} className="flex-shrink-0 text-white/60" />
      </Link>
    </div>
  );
}
