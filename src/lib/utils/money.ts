import type { Plan } from "@/types";

/** Demo rule: EMIs should stay under this share of income. */
export const EMI_SHARE_LIMIT = 0.4;

export function calcEMI(amount: number, tenure: number, annualRate = 0.14): number {
  const r = annualRate / 12;
  const growth = Math.pow(1 + r, tenure);
  return Math.round((amount * r * growth) / (growth - 1));
}

/** EMI total for this month (index 0) and each month after it, until the last payment. */
export function emiSchedule(plans: Pick<Plan, "monthlyEMI" | "tenure" | "paid">[]): number[] {
  const months = Math.max(0, ...plans.map((p) => p.tenure - p.paid));
  return Array.from({ length: months }, (_, i) =>
    plans.reduce((sum, p) => sum + (i < p.tenure - p.paid ? p.monthlyEMI : 0), 0)
  );
}

/** First month whose salary covers spending and EMIs, if spending stays the same. -1 if none does before the EMIs end. */
export function firstCoveredMonth(input: { income: number; spending: number; schedule: number[] }): number {
  return input.schedule.findIndex((emi) => input.spending + emi <= input.income);
}

/** Name of the month `offset` months from `today`. Uses the 1st, so the 31st never skips a month. */
export function monthName(today: Date, offset: number, style: "long" | "short" = "long"): string {
  return new Date(today.getFullYear(), today.getMonth() + offset, 1).toLocaleString("en-IN", { month: style });
}

export function daysLeftInMonth(today: Date): number {
  return new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate() - today.getDate();
}

/** Where a plan stands today. `plan.paid` counts payments made before this month. */
export function planNow(plan: Pick<Plan, "paid" | "tenure" | "dueDay">, today: Date) {
  const paid = Math.min(plan.tenure, plan.paid + (today.getDate() > plan.dueDay ? 1 : 0));
  const remaining = plan.tenure - paid;
  const nextDue =
    remaining === 0
      ? null
      : new Date(today.getFullYear(), today.getMonth() + (paid - plan.paid), plan.dueDay);
  return { paid, remaining, nextDue };
}

export function daysUntil(date: Date, today: Date): number {
  const day = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  return Math.round((day(date) - day(today)) / 86_400_000);
}

export interface Verdict {
  answer: "yes" | "wait" | "no";
  /** Months from now when the purchase fits. Null when it never does. */
  month: number | null;
  /** Monthly spending cut needed for it to fit. */
  trim: number;
  shareNow: number;
  shareIfNow: number;
  /** Share of income if bought in `month`, or after every current plan ends. */
  shareLater: number;
}

export function purchaseVerdict(input: {
  income: number;
  spending: number;
  schedule: number[];
  emi: number;
  maxTrim: number;
}): Verdict {
  const { income, spending, schedule, emi, maxTrim } = input;
  const emisIn = (month: number) => (schedule[month] ?? 0) + emi;
  const trimIn = (month: number) => Math.max(0, spending + emisIn(month) - income);
  const underLimit = (month: number) => emisIn(month) / income < EMI_SHARE_LIMIT;
  const shares = { shareNow: (schedule[0] ?? 0) / income, shareIfNow: emisIn(0) / income };

  if (trimIn(0) === 0 && underLimit(0)) {
    return { answer: "yes", month: 0, trim: 0, ...shares, shareLater: shares.shareIfNow };
  }
  for (let month = 1; month <= schedule.length; month++) {
    if (underLimit(month) && trimIn(month) <= maxTrim) {
      return { answer: "wait", month, trim: trimIn(month), ...shares, shareLater: emisIn(month) / income };
    }
  }
  return { answer: "no", month: null, trim: trimIn(schedule.length), ...shares, shareLater: emi / income };
}
