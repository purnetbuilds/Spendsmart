"use client";

import { useState } from "react";
import { PLANS } from "@/lib/data/plans";
import { formatINR } from "@/lib/utils/format";
import type { PayoffStrategy } from "@/types";
import { Flame, TrendingDown } from "lucide-react";

function calcPayoffOrder(strategy: PayoffStrategy) {
  return [...PLANS]
    .map((p) => ({
      ...p,
      balance: Math.round(p.principal * ((p.tenure - p.paid) / p.tenure)),
      monthsLeft: p.tenure - p.paid,
      totalInterestLeft: Math.round((p.totalInterest * (p.tenure - p.paid)) / p.tenure),
    }))
    .sort((a, b) =>
      strategy === "avalanche" ? b.apr - a.apr : a.balance - b.balance
    );
}

function interestSavedWithExtra(extra: number): number {
  const sorted = calcPayoffOrder("avalanche");
  const top = sorted[0];
  if (!top || extra <= 0) return 0;
  const r = top.apr / 100 / 12;
  const balance = top.balance;
  const newPayment = top.monthlyEMI + extra;
  if (r === 0) return 0;
  const newMonths = Math.ceil(
    -Math.log(1 - (balance * r) / newPayment) / Math.log(1 + r)
  );
  const originalInterest = top.monthlyEMI * top.monthsLeft - balance;
  const newInterest = newPayment * newMonths - balance;
  return Math.max(0, Math.round(originalInterest - newInterest));
}

export function PayoffTab() {
  const [strategy, setStrategy] = useState<PayoffStrategy>("avalanche");
  const [extra, setExtra] = useState(0);

  const ordered = calcPayoffOrder(strategy);
  const saved = interestSavedWithExtra(extra);
  const totalInterestLeft = ordered.reduce((s, p) => s + p.totalInterestLeft, 0);

  return (
    <div>
      {/* Strategy toggle */}
      <div className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-3.5">
        <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-3">
          Payoff Strategy
        </p>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setStrategy("avalanche")}
            className={`rounded-xl p-3.5 border transition-all text-left ${
              strategy === "avalanche"
                ? "bg-pri-500/15 border-pri-500/40"
                : "bg-white/[0.04] border-white/[0.07]"
            }`}
          >
            <Flame
              size={16}
              className={`mb-2 ${
                strategy === "avalanche" ? "text-pri-400" : "text-white/30"
              }`}
            />
            <p
              className={`font-display font-semibold text-[13px] ${
                strategy === "avalanche" ? "text-white" : "text-white/40"
              }`}
            >
              Avalanche
            </p>
            <p className="font-body text-[10px] text-white/30 mt-0.5 leading-relaxed">
              Highest APR first · saves most interest
            </p>
          </button>
          <button
            onClick={() => setStrategy("snowball")}
            className={`rounded-xl p-3.5 border transition-all text-left ${
              strategy === "snowball"
                ? "bg-pri-500/15 border-pri-500/40"
                : "bg-white/[0.04] border-white/[0.07]"
            }`}
          >
            <TrendingDown
              size={16}
              className={`mb-2 ${
                strategy === "snowball" ? "text-pri-400" : "text-white/30"
              }`}
            />
            <p
              className={`font-display font-semibold text-[13px] ${
                strategy === "snowball" ? "text-white" : "text-white/40"
              }`}
            >
              Snowball
            </p>
            <p className="font-body text-[10px] text-white/30 mt-0.5 leading-relaxed">
              Smallest balance first · builds momentum
            </p>
          </button>
        </div>
      </div>

      {/* Extra payment slider */}
      <div className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-3.5">
        <div className="flex justify-between items-center mb-3">
          <p className="font-body text-[11px] text-white/50">Extra payment / month</p>
          <p className="font-display font-bold text-[16px] text-white">
            {extra > 0 ? formatINR(extra) : "None"}
          </p>
        </div>
        <input
          type="range"
          min={0}
          max={10000}
          step={500}
          value={extra}
          onChange={(e) => setExtra(Number(e.target.value))}
          className="w-full accent-indigo-500"
        />
        <div className="flex justify-between mt-1">
          <span className="font-body text-[10px] text-white/25">₹0</span>
          <span className="font-body text-[10px] text-white/25">₹10K</span>
        </div>
        {extra > 0 && (
          <div className="mt-3 rounded-lg bg-pri-500/10 border border-pri-500/20 px-3 py-2">
            <p className="font-body text-[12px] text-pri-300">
              Paying {formatINR(extra)} extra saves{" "}
              <span className="font-bold text-pri-400">{formatINR(saved)}</span> in interest
            </p>
          </div>
        )}
      </div>

      {/* Total interest remaining */}
      <div className="rounded-xl bg-warn-500/10 border border-warn-500/20 px-4 py-3 mb-3.5 flex justify-between items-center">
        <p className="font-body text-[12px] text-white/60">Total interest remaining</p>
        <p className="font-display font-bold text-[16px] text-warn-400">
          {formatINR(totalInterestLeft)}
        </p>
      </div>

      {/* Ordered attack list */}
      <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-2">
        {strategy === "avalanche"
          ? "Attack order · highest APR first"
          : "Attack order · smallest balance first"}
      </p>
      <div className="flex flex-col gap-2">
        {ordered.map((p, i) => (
          <div
            key={p.id}
            className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 flex items-center gap-3"
          >
            <div className="w-7 h-7 rounded-full bg-white/[0.07] flex items-center justify-center flex-shrink-0">
              <span className="font-display font-bold text-[12px] text-white/50">{i + 1}</span>
            </div>
            <span className="text-xl">{p.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-[13px] text-white/85 truncate">
                {p.product}
              </p>
              <p className="font-body text-[11px] text-white/35">
                {p.monthsLeft} months left · {p.apr}% APR
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-display font-semibold text-[13px] text-white">
                {formatINR(p.balance)}
              </p>
              <p className="font-body text-[10px] text-warn-400">
                {formatINR(p.totalInterestLeft)} interest
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
