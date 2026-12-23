"use client";

import { useState } from "react";
import Link from "next/link";
import { Jacket } from "@/components/passbook/jacket";
import { PricePicker } from "@/components/passbook/price-picker";
import { useToday } from "@/hooks/use-today";
import { totalSpent } from "@/lib/data/categories";
import { MAX_TRIM, SCHEDULE, SHORTFALL } from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { cn } from "@/lib/utils";
import { formatINR } from "@/lib/utils/format";
import { calcEMI, EMI_SHARE_LIMIT, monthName, purchaseVerdict } from "@/lib/utils/money";

const pct = (share: number) => `${Math.round(share * 100)}%`;

export function CalculatorTab() {
  const today = useToday();
  const [amount, setAmount] = useState(50000);
  const [tenure, setTenure] = useState(6);

  if (!today) return null;

  const emi = calcEMI(amount, tenure);
  const v = purchaseVerdict({
    income: USER.income,
    spending: totalSpent,
    schedule: SCHEDULE,
    emi,
    maxTrim: MAX_TRIM,
  });
  const later = v.month === null ? null : monthName(today, v.month);

  const headline =
    v.answer === "yes" ? "Yes, it fits" : v.answer === "wait" ? `Wait until ${later}` : "No, not on EMI";
  const reason =
    SHORTFALL > 0
      ? `You're already ${formatINR(SHORTFALL)} short this month. This would add ${formatINR(emi)} more.`
      : `This adds ${formatINR(emi)} a month.`;

  const shares: [string, number][] = [
    ["Today", v.shareNow],
    ["If you buy now", v.shareIfNow],
  ];
  if (v.answer !== "yes") {
    shares.push([later ? `If you buy in ${later}` : "After your current plans end", v.shareLater]);
  }

  return (
    <>
      <div aria-live="polite">
        <Jacket title={headline}>
          <p>{reason}</p>
        </Jacket>
      </div>

      <section className="px-5 pt-6 pb-4">
        <PricePicker amount={amount} onAmount={setAmount} tenure={tenure} onTenure={setTenure} />
      </section>

      <table className="ledger">
        <thead>
          <tr>
            <th scope="col">EMIs as a share of income</th>
            <th scope="col">Aim: under {pct(EMI_SHARE_LIMIT)}</th>
          </tr>
        </thead>
        <tbody>
          {shares.map(([label, share]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td className={cn("!font-bold", share >= EMI_SHARE_LIMIT && "text-over")}>{pct(share)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="px-5 pt-6 pb-7">
        {v.answer !== "yes" && (
          <>
            <p className="text-lead text-pretty">
              {!later ? (
                "Close the monthly gap first, then save towards it or pick something cheaper."
              ) : v.trim > 0 ? (
                <>
                  To make {later} work, first trim{" "}
                  <strong className="whitespace-nowrap">{formatINR(Math.ceil(v.trim / 100) * 100)} a month</strong>.
                </>
              ) : (
                `To make ${later} work, keep spending where it is and add no other EMI.`
              )}
            </p>
            <Link href="/advisor?ask=gap" className="btn mt-4 mb-4">
              See the plan
            </Link>
          </>
        )}
        <p className="text-note text-mut">
          {formatINR(emi)} a month, {formatINR(emi * tenure - amount)} interest in total at 14%. Demo guidance, not
          financial advice.
        </p>
      </section>
    </>
  );
}
