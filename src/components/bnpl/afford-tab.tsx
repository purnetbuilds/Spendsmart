"use client";

import { useState } from "react";
import { PLANS } from "@/lib/data/plans";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";
import { CheckCircle2, XCircle, AlertCircle } from "lucide-react";

const APR_OPTIONS = [
  { label: "No Cost EMI (0%)", value: 0 },
  { label: "Low (10%)", value: 10 },
  { label: "Standard (14%)", value: 14 },
  { label: "High (18%)", value: 18 },
  { label: "Very High (24%)", value: 24 },
];

const TENURE_OPTIONS = [3, 6, 9, 12, 18, 24];

function calcEMI(principal: number, apr: number, months: number): number {
  if (apr === 0) return Math.ceil(principal / months);
  const r = apr / 100 / 12;
  return Math.ceil(
    (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1)
  );
}

export function AffordTab() {
  const [price, setPrice] = useState("");
  const [tenure, setTenure] = useState(6);
  const [aprIdx, setAprIdx] = useState(2);

  const apr = APR_OPTIONS[aprIdx].value;
  const priceNum = parseFloat(price.replace(/,/g, "")) || 0;
  const emi = priceNum > 0 ? calcEMI(priceNum, apr, tenure) : 0;
  const totalInterest = emi * tenure - priceNum;

  const currentTotalEMI = PLANS.reduce((s, p) => s + p.monthlyEMI, 0);
  const newTotalEMI = currentTotalEMI + emi;
  const newDebtRatio = Math.round((newTotalEMI / USER.income) * 100);
  const affordable = newDebtRatio <= 40 && emi <= USER.income * 0.2;

  return (
    <div>
      <div className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-3.5">
        <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-3">
          Can I Afford This?
        </p>

        {/* Price input */}
        <div className="mb-4">
          <label className="font-body text-[11px] text-white/40 mb-1.5 block">Item Price (₹)</label>
          <div className="flex items-center bg-white/[0.05] border border-white/[0.10] rounded-xl px-4 py-3 gap-2">
            <span className="font-display font-bold text-[18px] text-white/40">₹</span>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="e.g. 49999"
              className="bg-transparent font-display font-bold text-[20px] text-white outline-none flex-1 w-full placeholder:text-white/20"
            />
          </div>
        </div>

        {/* Tenure selector */}
        <div className="mb-4">
          <label className="font-body text-[11px] text-white/40 mb-1.5 block">Tenure (months)</label>
          <div className="flex gap-2 flex-wrap">
            {TENURE_OPTIONS.map((t) => (
              <button
                key={t}
                onClick={() => setTenure(t)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-body border transition-all ${
                  tenure === t
                    ? "bg-pri-500/20 border-pri-500/50 text-pri-300 font-semibold"
                    : "bg-white/[0.04] border-white/[0.08] text-white/40"
                }`}
              >
                {t}m
              </button>
            ))}
          </div>
        </div>

        {/* APR selector */}
        <div>
          <label className="font-body text-[11px] text-white/40 mb-1.5 block">Interest Rate</label>
          <div className="flex flex-col gap-1">
            {APR_OPTIONS.map((opt, i) => (
              <button
                key={opt.value}
                onClick={() => setAprIdx(i)}
                className={`flex items-center justify-between px-3 py-2.5 rounded-lg border transition-all ${
                  aprIdx === i
                    ? "bg-pri-500/15 border-pri-500/40"
                    : "bg-white/[0.03] border-white/[0.06]"
                }`}
              >
                <span
                  className={`font-body text-[12px] ${
                    aprIdx === i ? "text-white" : "text-white/40"
                  }`}
                >
                  {opt.label}
                </span>
                {aprIdx === i && (
                  <span className="w-2 h-2 rounded-full bg-pri-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      {priceNum > 0 && (
        <div className="animate-fade-up">
          <div className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-3">
            <div className="flex justify-between items-center py-2 border-b border-white/[0.06]">
              <span className="font-body text-[12px] text-white/50">Monthly EMI</span>
              <span className="font-display font-bold text-[16px] text-white">
                {formatINR(emi)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/[0.06]">
              <span className="font-body text-[12px] text-white/50">Total interest</span>
              <span
                className={`font-display font-semibold text-[14px] ${
                  totalInterest > 0 ? "text-warn-400" : "text-pri-400"
                }`}
              >
                {totalInterest > 0 ? formatINR(Math.round(totalInterest)) : "Free"}
              </span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-white/[0.06]">
              <span className="font-body text-[12px] text-white/50">New total EMI / mo</span>
              <span className="font-display font-semibold text-[14px] text-white">
                {formatINR(newTotalEMI)}
              </span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="font-body text-[12px] text-white/50">Debt-to-income ratio</span>
              <span
                className={`font-display font-semibold text-[14px] ${
                  newDebtRatio <= 30
                    ? "text-pri-400"
                    : newDebtRatio <= 40
                    ? "text-warn-400"
                    : "text-ora-400"
                }`}
              >
                {newDebtRatio}%
              </span>
            </div>
          </div>

          {/* Verdict */}
          <div
            className={`rounded-xl border p-4 flex items-start gap-3 ${
              affordable
                ? "bg-pri-500/10 border-pri-500/30"
                : newDebtRatio <= 50
                ? "bg-warn-500/10 border-warn-500/30"
                : "bg-ora-500/10 border-ora-500/30"
            }`}
          >
            {affordable ? (
              <CheckCircle2 size={18} className="text-pri-400 flex-shrink-0 mt-0.5" />
            ) : newDebtRatio <= 50 ? (
              <AlertCircle size={18} className="text-warn-400 flex-shrink-0 mt-0.5" />
            ) : (
              <XCircle size={18} className="text-ora-400 flex-shrink-0 mt-0.5" />
            )}
            <div>
              <p
                className={`font-display font-semibold text-[14px] mb-1 ${
                  affordable
                    ? "text-pri-300"
                    : newDebtRatio <= 50
                    ? "text-warn-300"
                    : "text-ora-300"
                }`}
              >
                {affordable
                  ? "Looks affordable"
                  : newDebtRatio <= 50
                  ? "Proceed with caution"
                  : "Avoid this purchase"}
              </p>
              <p className="font-body text-[12px] text-white/50 leading-relaxed">
                {affordable
                  ? `Adding ${formatINR(emi)}/mo keeps your EMI burden at ${newDebtRatio}% of income — within the healthy 40% limit.`
                  : newDebtRatio <= 50
                  ? `Your EMI burden would reach ${newDebtRatio}% of income. Consider a shorter tenure or a larger down payment.`
                  : `At ${newDebtRatio}% of income, this would put serious strain on your finances. Consider saving up instead.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {priceNum === 0 && (
        <div className="rounded-xl bg-white/[0.04] border border-white/[0.07] p-5 text-center">
          <p className="font-body text-[12px] text-white/30">
            Enter a price above to see if you can afford this purchase
          </p>
        </div>
      )}
    </div>
  );
}
