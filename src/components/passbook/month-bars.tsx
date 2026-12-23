import { cn } from "@/lib/utils";
import { formatPlain } from "@/lib/utils/format";

interface MonthBarsProps {
  label: string;
  rows: { month: string; amount: number; over: boolean }[];
  /** Draws a line on every bar at this amount. */
  limit?: number;
}

/** One bar per month with its amount written beside it. */
export function MonthBars({ label, rows, limit }: MonthBarsProps) {
  const max = Math.max(limit ?? 0, ...rows.map((r) => r.amount));

  return (
    <ol aria-label={label} className="flex flex-col gap-2 leading-tight">
      {rows.map(({ month, amount, over }) => (
        <li key={month} className="grid grid-cols-[40px_minmax(0,1fr)_60px] items-center gap-2.5">
          <span className="text-mut">{month}</span>
          <span className="relative block h-3.5">
            <span
              className={cn("block h-full rounded-r-[3px]", over ? "bg-over-fill" : "bg-good-fill")}
              style={{ width: `${(amount / max) * 100}%` }}
            />
            {limit !== undefined && (
              <span
                className="absolute -inset-y-1 w-0.5 bg-ink ring-2 ring-ground"
                style={{ left: `calc(${(limit / max) * 100}% - 2px)` }}
              />
            )}
          </span>
          <span className="text-right font-semibold">
            <span className="sr-only">₹</span>
            {formatPlain(amount)}
            {limit !== undefined && <span className="sr-only">{over ? ", over budget" : ", within budget"}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}
