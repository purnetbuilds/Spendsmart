"use client";

import { useState } from "react";
import Link from "next/link";
import { Slider } from "@/components/ui/slider";
import { useToday } from "@/hooks/use-today";
import { totalSpent } from "@/lib/data/categories";
import { MAX_TRIM, SCHEDULE, SHORTFALL } from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";
import { calcEMI, EMI_SHARE_LIMIT, monthName, purchaseVerdict } from "@/lib/utils/money";

const TENURES = [3, 6, 12] as const;

const TONES = {
  yes: { card: "border-pri-500/40 bg-pri-500/10", label: "text-pri-400" },
  wait: { card: "border-ora-500/40 bg-ora-500/10", label: "text-ora-400" },
  no: { card: "border-err-500/40 bg-err-500/10", label: "text-err-400" },
};

const pct = (share: number) => `${Math.round(share * 100)}%`;
const shareColor = (share: number) => (share < EMI_SHARE_LIMIT ? "text-pri-400" : "text-ora-400");

export function CalculatorTab() {
  const today = useToday();
  const [amount, setAmount] = useState(50000);
  const [tenure, setTenure] = useState<number>(6);

  if (!today) return null;

  const emi = calcEMI(amount, tenure);
  const v = purchaseVerdict({
    income: USER.income,
    spending: totalSpent,
    schedule: SCHEDULE,
    emi,
    maxTrim: MAX_TRIM,
  });
  const tone = TONES[v.answer];
  const later = v.month === null ? null : monthName(today, v.month);

  const headline =
    v.answer === "yes" ? "Yes, it fits" : v.answer === "wait" ? `Wait until ${later}` : "No, not on EMI";
  const reason =
    SHORTFALL > 0
      ? `You're already ${formatINR(SHORTFALL)} short this month. This would add ${formatINR(emi)} more.`
      : `This adds ${formatINR(emi)} a month.`;

  return (
    <div>
      {/* Price and tenure */}
      <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-4 mb-3.5">
        <div className="flex items-center justify-between mb-3">
          <span className="font-body text-[13px] text-white/70">Price</span>
          <span className="font-display font-bold text-[22px] text-white">{formatINR(amount)}</span>
        </div>
        <Slider
          aria-label="Price"
          min={10000}
          max={200000}
          step={5000}
          value={[amount]}
          onValueChange={(value) => {
            const next = Array.isArray(value) ? value[0] : value;
            if (typeof next === "number") setAmount(next);
          }}
        />
        <p className="font-body text-[13px] text-white/70 mt-4 mb-2">Pay over</p>
        <div className="grid grid-cols-3 gap-2">
          {TENURES.map((t) => (
            <button
              key={t}
              onClick={() => setTenure(t)}
              aria-pressed={tenure === t}
              className={`min-h-11 rounded-lg border font-display text-[13px] font-semibold transition-colors ${
                tenure === t
                  ? "border-pri-500/40 bg-pri-500/10 text-pri-400"
                  : "border-white/[0.12] text-white/70"
              }`}
            >
              {t} months
            </button>
          ))}
        </div>
      </div>

      {/* The answer */}
      <div aria-live="polite" className={`rounded-xl border p-4 mb-3.5 ${tone.card}`}>
        <p className={`font-body text-[12px] ${tone.label}`}>Our answer</p>
        <p className="font-display font-extrabold text-[30px] leading-tight tracking-tight text-white">
          {headline}
        </p>
        <p className="font-body text-[13px] text-white/80 mt-1">{reason}</p>
      </div>

      {/* Why */}
      <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-4 mb-3.5">
        <h2 className="font-display font-semibold text-[15px] text-white mb-2">
          EMIs as a share of income
        </h2>
        <dl className="space-y-1.5 font-body text-[13px]">
          {[
            ["Today", v.shareNow],
            ["If you buy now", v.shareIfNow],
            ...(v.answer === "yes"
              ? []
              : [[later ? `If you buy in ${later}` : "After your current plans end", v.shareLater] as const]),
          ].map(([label, share]) => (
            <div key={label} className="flex justify-between">
              <dt className="text-white/70">{label}</dt>
              <dd className={`font-semibold ${shareColor(Number(share))}`}>{pct(Number(share))}</dd>
            </div>
          ))}
        </dl>
        <p className="font-body text-[12px] text-white/60 mt-2.5">
          We aim to keep this under {pct(EMI_SHARE_LIMIT)}.
        </p>
      </div>

      {/* What to do */}
      {v.answer !== "yes" && (
        <div className="rounded-xl border border-white/[0.07] bg-[#161616] p-4 mb-3.5">
          <h2 className="font-display font-semibold text-[15px] text-white">
            {later ? `To make ${later} work` : "What to do instead"}
          </h2>
          <p className="font-body text-[13px] text-white/70 mt-1">
            {!later
              ? "Close the monthly gap first, then save towards it or pick something cheaper."
              : v.trim > 0
              ? `Trim about ${formatINR(Math.ceil(v.trim / 100) * 100)} a month from spending first.`
              : "Keep spending where it is and add no other EMI."}
          </p>
          <Link
            href="/advisor?ask=gap"
            className="mt-3.5 flex items-center justify-center min-h-11 rounded-lg bg-pri-500 text-n-950 font-display font-bold text-[14px] active:scale-[0.98] transition-transform"
          >
            See the plan
          </Link>
        </div>
      )}

      <p className="font-body text-[12px] text-white/60 leading-relaxed px-1">
        {formatINR(emi)} a month, {formatINR(emi * tenure - amount)} interest in total at 14%. Demo
        guidance, not financial advice.
      </p>
    </div>
  );
}
