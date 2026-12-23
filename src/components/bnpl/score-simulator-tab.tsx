"use client";

import { useState, useMemo } from "react";
import { ArrowUpRight, ArrowDownRight, CheckCircle2, Zap, AlertTriangle, X } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { ScoreArea } from "@/components/charts/score-area";
import { SHORTFALL } from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";
import { calcEMI } from "@/lib/utils/money";
import { simScore } from "@/lib/utils/score-sim";
import type { ScenarioType } from "@/types";

const SCENARIOS: {
  key: ScenarioType;
  label: string;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  colorActive: string;
}[] = [
  { key: "on-time", label: "On time",  Icon: CheckCircle2,  colorActive: "border-pri-500/40 bg-pri-500/10 text-pri-400" },
  { key: "early",   label: "Early",    Icon: Zap,           colorActive: "border-acc-500/40 bg-acc-500/10 text-acc-400" },
  { key: "miss",    label: "Miss 1",   Icon: AlertTriangle, colorActive: "border-warn-500/40 bg-warn-500/10 text-warn-400" },
  { key: "default", label: "Default",  Icon: X,             colorActive: "border-err-500/40 bg-err-500/10 text-err-400" },
];

export function ScoreSimulatorTab() {
  const [amount, setAmount]     = useState(50000);
  const [tenure, setTenure]     = useState(6);
  const [scenario, setScenario] = useState<ScenarioType>("on-time");

  const emi = useMemo(() => calcEMI(amount, tenure), [amount, tenure]);

  const simData = useMemo(
    () => simScore(USER.creditScore, amount, tenure, scenario),
    [amount, tenure, scenario]
  );

  const finalScore  = simData[simData.length - 1]?.score ?? USER.creditScore;
  const scoreChange = finalScore - USER.creditScore;
  const isPositive  = scoreChange >= 0;

  const monthLeft = -SHORTFALL - emi;

  return (
    <div>
      {/* Score comparison */}
      <div className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-body text-[11px] text-white/60 mb-1 uppercase tracking-wider">Current</p>
            <p className="font-display font-extrabold text-[28px] text-white leading-none">
              {USER.creditScore}
            </p>
          </div>

          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center ${
              isPositive ? "bg-pri-500/15" : "bg-err-500/15"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight size={16} className="text-pri-400" />
            ) : (
              <ArrowDownRight size={16} className="text-err-400" />
            )}
          </div>

          <div className="text-right">
            <p className="font-body text-[11px] text-white/60 mb-1 uppercase tracking-wider">Projected</p>
            <p
              className={`font-display font-extrabold text-[28px] leading-none ${
                isPositive ? "text-pri-400" : "text-err-400"
              }`}
            >
              {finalScore}
            </p>
            <p
              className={`font-body text-[11px] ${
                isPositive ? "text-pri-400" : "text-err-400"
              }`}
            >
              {isPositive ? "+" : ""}{scoreChange}
            </p>
          </div>
        </div>
      </div>

      {/* What the score doesn't show */}
      <div className="bg-ora-500/10 rounded-xl border border-ora-500/20 p-4 mb-3.5">
        <p className="font-display font-semibold text-[14px] text-white">
          {monthLeft < 0
            ? `But you'd be ${formatINR(-monthLeft)} short this month`
            : `You'd have ${formatINR(monthLeft)} left this month`}
        </p>
        <p className="font-body text-[12px] text-white/70 mt-1">
          That&apos;s with the new EMI added. A better score doesn&apos;t pay for it.
        </p>
      </div>

      {/* Amount + slider */}
      <div className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-3.5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-body text-[12px] text-white/60">
            ₹{amount.toLocaleString("en-IN")} over {tenure}mo
          </span>
          <span className="font-body text-[12px] text-white/60">
            EMI ₹{emi.toLocaleString("en-IN")}
          </span>
        </div>
        <Slider
          aria-label="Loan amount"
          min={10000}
          max={200000}
          step={5000}
          value={[amount]}
          onValueChange={(v) => {
            const val = Array.isArray(v) ? v[0] : v;
            if (typeof val === "number") setAmount(val);
          }}
        />
        {/* Tenure quick select */}
        <div className="flex gap-1.5 mt-3.5">
          {[3, 6, 12].map((t) => (
            <button
              key={t}
              onClick={() => setTenure(t)}
              className={`flex-1 rounded-lg border py-1.5 font-display text-[12px] font-semibold transition-colors ${
                tenure === t
                  ? "border-pri-500/40 bg-pri-500/10 text-pri-400"
                  : "border-white/[0.08] bg-transparent text-white/60"
              }`}
            >
              {t}mo
            </button>
          ))}
        </div>
      </div>

      {/* Scenario selector */}
      <div className="flex gap-1.5 mb-3.5">
        {SCENARIOS.map(({ key, label, Icon, colorActive }) => {
          const isActive = scenario === key;
          return (
            <button
              key={key}
              onClick={() => setScenario(key)}
              className={`flex-1 rounded-xl border py-2.5 flex flex-col items-center gap-1 transition-colors ${
                isActive ? colorActive : "border-white/[0.08] bg-transparent text-white/60"
              }`}
            >
              <Icon size={13} />
              <span className="font-body text-[10px]">{label}</span>
            </button>
          );
        })}
      </div>

      {/* Score chart */}
      <div className="mb-3.5">
        <ScoreArea data={simData} baseScore={USER.creditScore} scoreChange={scoreChange} />
      </div>

      <p className="font-body text-[12px] text-white/60 leading-relaxed px-1">
        A simplified estimate. Real scores depend on your full credit history.
      </p>
    </div>
  );
}
