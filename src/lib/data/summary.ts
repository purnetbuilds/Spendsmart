import type { LedgerEntry } from "@/components/passbook/balance-ledger";
import type { AdvisorContext } from "@/lib/advisor-replies";
import { emiSchedule, firstCoveredMonth } from "@/lib/utils/money";
import { CATS, totalBudget, totalSpent } from "./categories";
import { PLANS } from "./plans";
import { SUBS, subTotal, wasteCost } from "./subscriptions";
import { USER } from "./user";

/** The one place money totals come from. Every screen and the advisor read these. */
const eatingOutCat = CATS.find((c) => c.id === "food")!;
const shoppingCat = CATS.find((c) => c.id === "shopping")!;

export const SCHEDULE = emiSchedule(PLANS);
export const TOTAL_EMI = SCHEDULE[0] ?? 0;
/** Positive when more goes out than comes in. */
export const SHORTFALL = totalSpent + TOTAL_EMI - USER.income;
/** Next month's gap if spending stays the same. Cuts are measured against this, as this month is already spent. */
export const NEXT_SHORTFALL = totalSpent + (SCHEDULE[1] ?? 0) - USER.income;

export const PAUSE_SHOPPING = shoppingCat.amount;
export const HALVE_EATING_OUT = eatingOutCat.amount / 2;
export const MAX_TRIM = PAUSE_SHOPPING + HALVE_EATING_OUT;

/** First month whose EMIs are at their lowest level. */
export const EASIER_MONTH = SCHEDULE.indexOf(Math.min(...SCHEDULE));
/** First month that isn't short if spending stays the same. -1 if there is none. */
export const COVERED_MONTH = firstCoveredMonth({ income: USER.income, spending: totalSpent, schedule: SCHEDULE });

/** This month in order: salary, the three biggest spends, the rest, then EMIs. */
const biggest = [...CATS].sort((a, b) => b.amount - a.amount).slice(0, 3);
export const MONTH_LEDGER: LedgerEntry[] = [
  { label: "Salary in", amount: USER.income },
  ...biggest.map((c) => ({ label: c.label, amount: -c.amount })),
  { label: "Everything else", amount: biggest.reduce((sum, c) => sum + c.amount, 0) - totalSpent, href: "/spend" },
  { label: "EMIs", amount: -TOTAL_EMI, href: "/bnpl" },
];
/** The same month in three rows. */
export const SHORT_LEDGER: LedgerEntry[] = [
  { label: "Salary in", amount: USER.income },
  { label: "Spending", amount: -totalSpent },
  { label: "EMIs", amount: -TOTAL_EMI },
];

export function advisorContext(today: Date): AdvisorContext {
  return {
    today,
    income: USER.income,
    spending: totalSpent,
    budget: totalBudget,
    schedule: SCHEDULE,
    shopping: shoppingCat.amount,
    eatingOut: eatingOutCat.amount,
    eatingOutPrev: eatingOutCat.prev,
    subsTotal: subTotal,
    subsCount: SUBS.length,
    lowUseTotal: wasteCost,
  };
}
