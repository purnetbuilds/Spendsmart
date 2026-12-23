"use client";

import { useState } from "react";
import { ScoreLine } from "@/components/charts/score-line";
import { Jacket } from "@/components/passbook/jacket";
import { PricePicker } from "@/components/passbook/price-picker";
import { Segmented } from "@/components/passbook/segmented";
import { SHORTFALL } from "@/lib/data/summary";
import { USER } from "@/lib/data/user";
import { formatINR } from "@/lib/utils/format";
import { calcEMI } from "@/lib/utils/money";
import { simScore } from "@/lib/utils/score-sim";
import type { ScenarioType } from "@/types";

const SCENARIOS: { value: ScenarioType; label: string }[] = [
  { value: "on-time", label: "Pay on time" },
  { value: "early", label: "Pay it off early" },
  { value: "miss", label: "Miss one" },
  { value: "default", label: "Stop paying" },
];

export function ScoreSimulatorTab() {
  const [amount, setAmount] = useState(50000);
  const [tenure, setTenure] = useState(6);
  const [scenario, setScenario] = useState<ScenarioType>("on-time");

  const points = simScore(USER.creditScore, amount, tenure, scenario);
  const final = points[points.length - 1]?.score ?? USER.creditScore;
  const change = final - USER.creditScore;
  const monthLeft = -SHORTFALL - calcEMI(amount, tenure);

  return (
    <>
      <div aria-live="polite">
        <Jacket
          title={
            change === 0
              ? `Your score stays at ${final}`
              : `Your score ${change > 0 ? "rises" : "falls"} to ${final}`
          }
        >
          <p>
            {monthLeft < 0
              ? change > 0
                ? `But this EMI leaves you ${formatINR(-monthLeft)} short this month. A better score doesn't pay for it.`
                : `And this EMI leaves you ${formatINR(-monthLeft)} short this month.`
              : `This EMI leaves you ${formatINR(monthLeft)} this month.`}
          </p>
        </Jacket>
      </div>

      <section className="px-5 pt-6">
        <PricePicker amount={amount} onAmount={setAmount} tenure={tenure} onTenure={setTenure} />
      </section>

      <section className="px-5 pt-8">
        <h2 className="text-head font-bold mb-3">If you take it and…</h2>
        <Segmented label="How you pay" options={SCENARIOS} value={scenario} onChange={setScenario} columns={2} />
      </section>

      <section className="px-5 pt-8 pb-7">
        <h2 className="text-head font-bold">Your score over {tenure} months</h2>
        <p className="text-note text-mut mt-0.5 mb-3">The dashed line is today&apos;s {USER.creditScore}.</p>
        <ScoreLine data={points} baseScore={USER.creditScore} />
        <p className="mt-3 text-note text-mut">
          A simplified estimate. Real scores depend on your full credit history.
        </p>
      </section>
    </>
  );
}
