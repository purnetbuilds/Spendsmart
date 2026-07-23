import { PLANS } from "@/lib/data/plans";
import { formatINR } from "@/lib/utils/format";
import { Calendar as CalIcon, CheckCircle2, AlertCircle, Clock } from "lucide-react";

const DAYS_IN_APRIL = 30;
const MONTH_LABEL = "April 2025";
const START_DAY_OF_WEEK = 2; // April 1 is Tuesday
const TODAY = 22;

function getDayNumber(dateStr: string): number {
  const match = dateStr.match(/(\d+)$/);
  return match ? parseInt(match[1]) : 0;
}

const statusConfig = {
  "on-track": {
    pill: "bg-pri-500/20 border-pri-500/40 text-pri-300",
    icon: CheckCircle2,
    iconColor: "text-pri-400",
    dot: "bg-pri-400",
  },
  "almost-done": {
    pill: "bg-warn-500/10 border-warn-500/30 text-warn-300",
    icon: Clock,
    iconColor: "text-warn-400",
    dot: "bg-warn-400",
  },
  overdue: {
    pill: "bg-ora-500/10 border-ora-500/30 text-ora-300",
    icon: AlertCircle,
    iconColor: "text-ora-400",
    dot: "bg-ora-400",
  },
};

export default function CalendarPage() {
  const plansByDay: Record<number, typeof PLANS> = {};
  PLANS.forEach((p) => {
    const day = getDayNumber(p.nextDue);
    if (!plansByDay[day]) plansByDay[day] = [];
    plansByDay[day].push(p);
  });

  const totalCells = Math.ceil((DAYS_IN_APRIL + START_DAY_OF_WEEK) / 7) * 7;

  return (
    <div className="px-4 py-4 pb-6">
      <div className="flex items-center gap-2 mb-4">
        <CalIcon size={16} className="text-pri-400" />
        <p className="font-display font-semibold text-[16px] text-white">{MONTH_LABEL}</p>
      </div>

      {/* Summary strip */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {PLANS.map((p) => {
          const cfg = statusConfig[p.status];
          return (
            <div
              key={p.id}
              className={`flex-shrink-0 rounded-xl border px-3 py-2.5 ${cfg.pill}`}
            >
              <p className="font-body text-[10px] text-white/40 mb-0.5">{p.nextDue}</p>
              <p className="font-display font-bold text-[16px] text-white">{formatINR(p.monthlyEMI)}</p>
              <p className="font-body text-[11px] truncate max-w-[110px]">
                {p.product.split(" ").slice(0, 2).join(" ")}
              </p>
            </div>
          );
        })}
      </div>

      {/* Calendar grid */}
      <div className="bg-[#161616] rounded-2xl border border-white/[0.07] overflow-hidden mb-3">
        <div className="grid grid-cols-7 border-b border-white/[0.07]">
          {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
            <div key={d} className="py-2 text-center font-body text-[10px] text-white/25 font-semibold">
              {d}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7">
          {Array.from({ length: totalCells }).map((_, i) => {
            const dayNum = i - START_DAY_OF_WEEK + 1;
            const inMonth = dayNum >= 1 && dayNum <= DAYS_IN_APRIL;
            const plans = inMonth ? plansByDay[dayNum] : undefined;
            const isToday = dayNum === TODAY;

            return (
              <div
                key={i}
                className={`relative min-h-[52px] p-1 border-r border-b border-white/[0.05] ${
                  !inMonth ? "opacity-0 pointer-events-none" : ""
                }`}
              >
                <span
                  className={`text-[11px] font-body w-5 h-5 flex items-center justify-center rounded-full ${
                    isToday
                      ? "bg-pri-500 text-white font-bold"
                      : "text-white/40"
                  }`}
                >
                  {inMonth ? dayNum : ""}
                </span>
                {plans?.map((p) => {
                  const cfg = statusConfig[p.status];
                  const StatusIcon = cfg.icon;
                  return (
                    <div
                      key={p.id}
                      className={`mt-0.5 rounded px-1 py-0.5 border ${cfg.pill} flex items-center gap-0.5`}
                    >
                      <StatusIcon size={8} className={cfg.iconColor} />
                      <span className="font-display text-[9px] font-bold">
                        {(p.monthlyEMI / 1000).toFixed(0)}K
                      </span>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 mb-4 px-1">
        {Object.entries(statusConfig).map(([key, cfg]) => (
          <div key={key} className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
            <span className="font-body text-[10px] text-white/35 capitalize">
              {key.replace("-", " ")}
            </span>
          </div>
        ))}
      </div>

      {/* Detail list */}
      <p className="font-body text-[10px] font-semibold text-white/30 uppercase tracking-widest mb-2">
        This Month
      </p>
      {PLANS.map((p) => {
        const cfg = statusConfig[p.status];
        const StatusIcon = cfg.icon;
        const daysUntil = getDayNumber(p.nextDue) - TODAY;
        return (
          <div
            key={p.id}
            className="bg-[#161616] rounded-xl border border-white/[0.07] p-4 mb-2 flex items-center gap-3"
          >
            <span className="text-xl">{p.emoji}</span>
            <div className="flex-1 min-w-0">
              <p className="font-display font-semibold text-[13px] text-white/85 truncate">
                {p.product}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <StatusIcon size={11} className={cfg.iconColor} />
                <span className={`font-body text-[11px] ${cfg.iconColor}`}>
                  {p.nextDue}
                  {daysUntil > 0
                    ? ` · ${daysUntil}d away`
                    : daysUntil === 0
                    ? " · Due today"
                    : " · Overdue"}
                </span>
              </div>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="font-display font-bold text-[15px] text-white">
                {formatINR(p.monthlyEMI)}
              </p>
              <p className="font-body text-[10px] text-white/30">
                {p.tenure - p.paid} left
              </p>
            </div>
          </div>
        );
      })}

      <div className="bg-white/[0.04] rounded-xl border border-white/[0.07] px-4 py-3 flex justify-between items-center">
        <span className="font-body text-[12px] text-white/50">Total due this month</span>
        <span className="font-display font-bold text-[16px] text-white">
          {formatINR(PLANS.reduce((s, p) => s + p.monthlyEMI, 0))}
        </span>
      </div>
    </div>
  );
}
