import type { MonthlyTrend } from "@/types";
import { totalBudget, totalPrev, totalSpent } from "./categories";

export const MONTHLY_TREND: MonthlyTrend[] = [
  { offset: -5, spent: 68000, budget: totalBudget },
  { offset: -4, spent: 72000, budget: totalBudget },
  { offset: -3, spent: 82000, budget: totalBudget },
  { offset: -2, spent: 69000, budget: totalBudget },
  { offset: -1, spent: totalPrev, budget: totalBudget },
  { offset: 0, spent: totalSpent, budget: totalBudget },
];
