import { cn } from "@/lib/utils";
import { formatINR, formatPlain } from "@/lib/utils/format";

interface EmiStepsProps {
  /** `short` marks months where money runs out. */
  steps: { month: string; amount: number; short: boolean }[];
}

const TALLEST = 120;

/** EMIs as a staircase going down. The amount is written only where it changes. */
export function EmiSteps({ steps }: EmiStepsProps) {
  const max = Math.max(...steps.map((s) => s.amount));

  return (
    <ol aria-label="EMIs month by month" className="mt-5 flex items-end gap-0.5">
      {steps.map(({ month, amount, short }, i) => (
        <li key={month} className="flex-1 min-w-0">
          {amount !== steps[i - 1]?.amount && (
            <span aria-hidden="true" className="block mb-0.5 whitespace-nowrap text-note font-bold">
              {formatPlain(amount)}
            </span>
          )}
          <span
            aria-hidden="true"
            className={cn("block", short ? "bg-over-fill" : "bg-good-fill")}
            style={{ height: `${(amount / max) * TALLEST}px` }}
          />
          <span className="block mt-1.5 text-note text-mut">
            {month}
            <span className="sr-only">
              : {formatINR(amount)}
              {short && ", short this month"}
            </span>
          </span>
        </li>
      ))}
    </ol>
  );
}
