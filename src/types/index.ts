import type { ComponentType } from "react";

export interface User {
  name: string;
  creditScore: number;
  scoreChange: number;
  creditLimit: number;
  creditUsed: number;
  income: number;
}

export interface Category {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number; color?: string }>;
  color: string;
  amount: number;
  budget: number;
  prev: number;
}

export interface Plan {
  id: number;
  product: string;
  merchant: string;
  emoji: string;
  principal: number;
  tenure: number;
  monthlyEMI: number;
  apr: number;
  totalInterest: number;
  /** Payments made before this month. */
  paid: number;
  /** Day of the month the EMI is due. */
  dueDay: number;
  /** Which past payments were late, counting from 0. */
  latePayments: number[];
}

export interface Subscription {
  id: number;
  name: string;
  icon: ComponentType<{ size?: number; color?: string }>;
  color: string;
  cost: number;
  used: number | null;
  unit: string;
  perUse: number | null;
}

export interface MonthlyTrend {
  /** Months from now: 0 is this month, -1 last month. */
  offset: number;
  spent: number;
  budget: number;
}

export type MessageRole = "ai" | "user";

export interface Message {
  id: number;
  role: MessageRole;
  text: string;
  actions?: string[];
  onAction?: (action: string) => void;
}

export interface AIResponse {
  text: string;
  actions: string[];
}

export type ScenarioType = "on-time" | "early" | "miss" | "default";

export interface ScorePoint {
  month: string;
  score: number;
  event: string;
  type: "positive" | "negative" | "neutral" | "recovery";
}
