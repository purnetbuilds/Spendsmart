import type { Category } from "@/types";
import { subTotal } from "./subscriptions";

export const CATS: Category[] = [
  { id: "food",          label: "Restaurants", amount: 18500, budget: 15000, prev: 16000 },
  { id: "shopping",      label: "Shopping", amount: 12400, budget: 12000, prev: 14200 },
  { id: "rent",          label: "Rent", amount: 25000, budget: 25000, prev: 25000 },
  { id: "transport",     label: "Transport", amount: 4200,  budget: 5000,  prev: 4800  },
  { id: "subs",          label: "Subscriptions", amount: subTotal, budget: 2500,  prev: 2800  },
  { id: "fitness",       label: "Fitness", amount: 2500,  budget: 3000,  prev: 2500  },
  { id: "entertainment", label: "Entertainment", amount: 5022,  budget: 5000,  prev: 6200  },
  { id: "coffee",        label: "Coffee", amount: 3800,  budget: 3000,  prev: 3400  },
];

export const totalSpent    = CATS.reduce((s, c) => s + c.amount, 0);
export const totalBudget   = CATS.reduce((s, c) => s + c.budget, 0);
export const totalPrev     = CATS.reduce((s, c) => s + c.prev, 0);
