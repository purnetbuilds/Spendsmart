"use client";

import { Jacket } from "@/components/passbook/jacket";
import { useToday } from "@/hooks/use-today";
import { CATS, totalBudget, totalSpent } from "@/lib/data/categories";
import type { Category } from "@/types";
import { cn } from "@/lib/utils";
import { formatINR, formatPlain } from "@/lib/utils/format";
import { daysLeftInMonth, monthName } from "@/lib/utils/money";

const byAmount = [...CATS].sort((a, b) => b.amount - a.amount);
const max = Math.max(...CATS.flatMap((c) => [c.amount, c.budget]));

export function CategoriesTab() {
  const today = useToday();
  const over = totalSpent - totalBudget;
  const daysLeft = today && daysLeftInMonth(today);

  return (
    <>
      <Jacket title={over > 0 ? `${formatINR(over)} over budget` : `${formatINR(-over)} left to spend`}>
        <p>
          You&apos;ve spent {formatINR(totalSpent)} of {formatINR(totalBudget)}
          {daysLeft === null ? "" : daysLeft === 0 ? ", on the last day" : `, with ${daysLeft} ${daysLeft === 1 ? "day" : "days"} left`}.
        </p>
      </Jacket>
      <p className="px-5 pt-3 pb-1.5 border-b-2 border-ink text-note text-mut">
        Biggest first. The line on each bar is its budget.
      </p>
      <ul>
        {byAmount.map((cat) => (
          <CategoryRow key={cat.id} cat={cat} lastMonth={today && monthName(today, -1)} />
        ))}
      </ul>
    </>
  );
}

function CategoryRow({ cat, lastMonth }: { cat: Category; lastMonth: string | null }) {
  const over = cat.amount - cat.budget;
  const change = cat.amount - cat.prev;

  return (
    <li className="px-5 pt-3 pb-3.5 border-b border-line">
      <div className="flex items-baseline justify-between gap-3">
        <span className="font-semibold">{cat.label}</span>
        <span className="font-bold">{formatINR(cat.amount)}</span>
      </div>
      <div className="flex items-baseline justify-between gap-3 text-note text-mut">
        <span>
          <span className={cn(over > 0 && "font-semibold text-over")}>
            {over > 0 ? `${formatPlain(over)} over` : over === 0 ? "On budget" : `${formatPlain(-over)} left`}
          </span>
          {change !== 0 && lastMonth && `, ${change > 0 ? "up" : "down"} ${formatPlain(Math.abs(change))} from ${lastMonth}`}
        </span>
        <span className="flex-shrink-0">of {formatPlain(cat.budget)}</span>
      </div>
      <div aria-hidden="true" className="relative mt-2.5 mb-1 h-2">
        <div
          className={cn("h-full rounded-r-[3px]", over > 0 ? "bg-over-fill" : "bg-good-fill")}
          style={{ width: `${(cat.amount / max) * 100}%` }}
        />
        <div
          className="absolute -inset-y-1 w-0.5 bg-ink ring-2 ring-ground"
          style={{ left: `calc(${(cat.budget / max) * 100}% - 2px)` }}
        />
      </div>
    </li>
  );
}
