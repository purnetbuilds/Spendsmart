import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types";
import { formatINR } from "@/lib/utils/format";
import { planNow } from "@/lib/utils/money";

interface PlanRowProps {
  plan: Plan;
  today: Date;
  expanded: boolean;
  onToggle: () => void;
}

export function PlanRow({ plan, today, expanded, onToggle }: PlanRowProps) {
  const { paid, remaining } = planNow(plan, today);
  const late = plan.latePayments.length;

  return (
    <li className="border-b border-line">
      <button onClick={onToggle} aria-expanded={expanded} className="w-full px-5 pt-3.5 pb-4 text-left">
        <span className="flex items-baseline justify-between gap-3">
          <span className="text-lead font-bold">{plan.product}</span>
          <span className="text-lead font-bold">{formatINR(plan.monthlyEMI)}</span>
        </span>
        <span className="flex items-center justify-between gap-3 text-note text-mut">
          <span>
            {remaining === 0 ? "Paid off this month" : `${remaining} ${remaining === 1 ? "payment" : "payments"} left`}
            {late > 0 && (
              <>
                , <span className="font-semibold text-over">{late} paid late</span>
              </>
            )}
          </span>
          <ChevronDown size={18} className={cn("transition-transform", expanded && "rotate-180")} />
        </span>
        {/* One mark per payment, filled once it is made. */}
        <span
          role="img"
          aria-label={`${paid} of ${plan.tenure} payments made`}
          className="mt-2 flex gap-1"
        >
          {Array.from({ length: plan.tenure }, (_, i) => (
            <span
              key={i}
              className={cn(
                "h-2.5 flex-1 rounded-[2px]",
                i >= paid ? "bg-soft" : plan.latePayments.includes(i) ? "bg-over-fill" : "bg-good-fill"
              )}
            />
          ))}
        </span>
      </button>

      {expanded && (
        <div className="px-5 pb-5">
          <dl className="flex flex-col gap-1.5">
            {[
              ["Price", formatINR(plan.principal)],
              [`Interest at ${plan.apr}%`, formatINR(plan.totalInterest)],
              ["Total cost", formatINR(plan.principal + plan.totalInterest)],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <dt className="text-mut">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
          {remaining > 0 && (
            <Link href="/advisor?ask=early" className="btn btn-line mt-4">
              Should I pay early?
            </Link>
          )}
        </div>
      )}
    </li>
  );
}
