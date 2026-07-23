import { PLANS } from "@/lib/data/plans";
import { USER } from "@/lib/data/user";
import { totalSpent, totalBudget } from "@/lib/data/categories";
import { formatINR } from "@/lib/utils/format";
import { HomeCatList } from "@/components/home/home-cat-list";
import { BorderBeam } from "@/components/ui/border-beam";
import {
  ChevronRight,
  Sparkles,
  Zap,
  Target,
  TrendingDown,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const totalOutstanding = PLANS.reduce(
    (s, p) => s + p.principal * ((p.tenure - p.paid) / p.tenure),
    0
  );
  const totalEMI = PLANS.reduce((s, p) => s + p.monthlyEMI, 0);
  const totalInterestLeft = PLANS.reduce(
    (s, p) => s + (p.totalInterest * (p.tenure - p.paid)) / p.tenure,
    0
  );
  const totalInterestSaved = PLANS.reduce((s, p) => s + (p.interestSaved ?? 0), 0);

  const emiRatio = Math.round((totalEMI / USER.income) * 100);
  const emiHealthy = emiRatio <= 40;

  const dayMap: Record<string, number> = { "Apr 15": 15, "Apr 20": 20, "Apr 28": 28 };
  const sortedByDue = PLANS.slice().sort(
    (a, b) => (dayMap[a.nextDue] ?? 99) - (dayMap[b.nextDue] ?? 99)
  );

  const budgetPct = Math.round((totalSpent / totalBudget) * 100);
  const budgetDiff = totalBudget - totalSpent;
  const isOver = budgetDiff < 0;
  const barColor =
    budgetPct >= 100 ? "bg-ora-500" : budgetPct >= 80 ? "bg-warn-400" : "bg-pri-500";

  return (
    <div className="px-4 py-4 pb-6">
      {/* A. Debt load hero */}
      <div className="relative overflow-hidden bg-[#161616] rounded-2xl border border-white/[0.07] p-5 mb-3.5 animate-fade-up">
        <BorderBeam size={120} duration={8} colorFrom="#4F46E5" colorTo="#34D399" />
        <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-3">
          Debt Load
        </p>
        <div className="flex items-end justify-between mb-4">
          <div>
            <p className="font-display font-extrabold text-[36px] text-white leading-none">
              {formatINR(Math.round(totalOutstanding))}
            </p>
            <p className="font-body text-[12px] text-white/40 mt-1">total outstanding</p>
          </div>
          <div className="text-right">
            <p className="font-display font-bold text-[20px] text-white leading-none">
              {formatINR(totalEMI)}
            </p>
            <p className="font-body text-[11px] text-white/40">/month EMI</p>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-1.5">
            <span className="font-body text-[11px] text-white/40">EMI burden</span>
            <span
              className={`font-body text-[11px] font-semibold ${
                emiHealthy ? "text-pri-400" : "text-ora-400"
              }`}
            >
              {emiRatio}% of income {emiHealthy ? "· healthy" : "· high"}
            </span>
          </div>
          <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all ${
                emiHealthy ? "bg-pri-500" : "bg-ora-500"
              }`}
              style={{ width: `${Math.min(emiRatio, 100)}%` }}
            />
          </div>
        </div>
      </div>

      {/* B. Payment timeline strip */}
      <div className="mb-3.5 animate-fade-up d1">
        <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-2">
          Upcoming Payments
        </p>
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {sortedByDue.map((p) => {
            const statusStyle =
              p.status === "overdue"
                ? "border-ora-500/40 bg-ora-500/10"
                : p.status === "almost-done"
                ? "border-warn-400/30 bg-warn-500/10"
                : "border-white/[0.07] bg-[#161616]";
            return (
              <Link
                key={p.id}
                href="/bnpl"
                className={`flex-shrink-0 rounded-xl border p-3 min-w-[120px] active:scale-95 transition-transform ${statusStyle}`}
              >
                <p className="text-xl mb-1">{p.emoji}</p>
                <p className="font-display font-semibold text-[12px] text-white/80 truncate">
                  {p.product.split(" ").slice(0, 2).join(" ")}
                </p>
                <p className="font-body text-[10px] text-white/40">{p.nextDue}</p>
                <p className="font-display font-bold text-[14px] text-white mt-1">
                  {formatINR(p.monthlyEMI)}
                </p>
              </Link>
            );
          })}
        </div>
      </div>

      {/* C. Interest saved / owed */}
      <div className="grid grid-cols-2 gap-2 mb-3.5 animate-fade-up d1">
        <div className="bg-pri-500/10 border border-pri-500/20 rounded-xl p-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Zap size={13} className="text-pri-400" />
            <span className="font-body text-[10px] text-white/40 uppercase tracking-wider">Saved</span>
          </div>
          <p className="font-display font-bold text-[22px] text-white leading-none">
            {formatINR(totalInterestSaved)}
          </p>
          <p className="font-body text-[10px] text-pri-400 mt-1">interest avoided</p>
        </div>
        <div className="bg-[#161616] border border-white/[0.07] rounded-xl p-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Target size={13} className="text-warn-400" />
            <span className="font-body text-[10px] text-white/40 uppercase tracking-wider">Owed</span>
          </div>
          <p className="font-display font-bold text-[22px] text-white leading-none">
            {formatINR(Math.round(totalInterestLeft))}
          </p>
          <p className="font-body text-[10px] text-warn-400 mt-1">interest still due</p>
        </div>
      </div>

      {/* D. Budget gauge */}
      <div className="bg-[#161616] rounded-xl p-4 border border-white/[0.07] mb-3.5 animate-fade-up d2">
        <div className="flex items-center justify-between mb-3">
          <p className="font-display font-semibold text-[13px] text-white/70">Monthly Spend</p>
          <Link href="/spend" className="font-body text-[11px] text-pri-400 flex items-center gap-0.5">
            Details <ChevronRight size={12} />
          </Link>
        </div>
        <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden mb-2">
          <div
            className={`h-full rounded-full transition-all ${barColor}`}
            style={{ width: `${Math.min(budgetPct, 100)}%` }}
          />
        </div>
        <div className="flex justify-between">
          <span className="font-body text-[11px] text-white/35">{formatINR(totalSpent)} spent</span>
          <span className={`font-body text-[11px] ${isOver ? "text-ora-400" : "text-white/35"}`}>
            {isOver
              ? `Over by ${formatINR(Math.abs(budgetDiff))}`
              : `${formatINR(budgetDiff)} left`}
          </span>
        </div>
      </div>

      {/* E. Top categories */}
      <div className="mb-3.5 animate-fade-up d3">
        <div className="bg-[#161616] rounded-xl border border-white/[0.07] overflow-hidden">
          <div className="flex items-center justify-between px-4 pt-4 pb-2">
            <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest">
              Top Categories
            </p>
            <Link href="/spend" className="font-body text-[11px] text-pri-400 flex items-center gap-0.5">
              See all <ChevronRight size={12} />
            </Link>
          </div>
          <div className="px-4 pb-2">
            <HomeCatList />
          </div>
        </div>
      </div>

      {/* F. Quick actions */}
      <div className="grid grid-cols-2 gap-2 mb-3.5 animate-fade-up d3">
        <Link
          href="/bnpl"
          className="bg-[#161616] border border-white/[0.07] rounded-xl p-4 flex flex-col gap-2 active:scale-95 transition-transform"
        >
          <TrendingDown size={16} className="text-pri-400" />
          <p className="font-display font-semibold text-[13px] text-white/80">Payoff Strategy</p>
          <p className="font-body text-[11px] text-white/35">Avalanche or snowball</p>
        </Link>
        <Link
          href="/bnpl?tab=simulator"
          className="bg-[#161616] border border-white/[0.07] rounded-xl p-4 flex flex-col gap-2 active:scale-95 transition-transform"
        >
          <AlertCircle size={16} className="text-warn-400" />
          <p className="font-display font-semibold text-[13px] text-white/80">Can I Afford This?</p>
          <p className="font-body text-[11px] text-white/35">Run a quick check</p>
        </Link>
      </div>

      {/* G. AI CTA */}
      <Link
        href="/advisor"
        className="relative overflow-hidden bg-gradient-to-br from-pri-600 to-pri-800 rounded-xl flex items-center gap-3 p-4 text-white w-full animate-fade-up d4"
      >
        <BorderBeam size={100} duration={6} colorFrom="#34D399" colorTo="#818CF8" />
        <Sparkles size={18} className="flex-shrink-0 opacity-80" />
        <div className="flex-1">
          <p className="font-display font-semibold text-[14px]">Debt Advisor</p>
          <p className="font-body text-[11px] text-white/60">Personalized payoff advice</p>
        </div>
        <ChevronRight size={16} className="flex-shrink-0 text-white/50" />
      </Link>
    </div>
  );
}
