"use client";

import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine } from "recharts";
import type { ScorePoint } from "@/types";

interface ScoreLineProps {
  data: ScorePoint[];
  baseScore: number;
}

function PointTooltip({ active, payload }: { active?: boolean; payload?: { payload: ScorePoint }[] }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="bg-panel border border-line rounded-ui px-3 py-2 text-note max-w-[180px]">
      <p className="font-bold">{point.score}</p>
      <p className="text-mut">
        {monthLabel(point.month)}: {point.event}
      </p>
    </div>
  );
}

const monthLabel = (key: string) => (key === "M0" ? "Start" : `Month ${key.slice(1)}`);

/** Only a missed payment gets its own colour. */
function PointDot({ cx, cy, payload }: { cx?: number; cy?: number; payload?: ScorePoint }) {
  if (cx === undefined || cy === undefined || !payload) return null;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={5}
      fill={payload.type === "negative" ? "var(--over-fill)" : "var(--good-fill)"}
      stroke="var(--ground)"
      strokeWidth={2}
    />
  );
}

const tick = { fontSize: 13, fill: "var(--mut)" };

/** Round axis steps that cover every score and today's. */
function axisTicks(scores: number[]): number[] {
  const low = Math.min(...scores);
  const high = Math.max(...scores);
  const step = [5, 10, 20, 25, 50].find((s) => (high - low) / s <= 4) ?? 100;
  const start = Math.floor(low / step) * step;
  const count = Math.ceil((high - start) / step) + 1;
  return Array.from({ length: count }, (_, i) => start + i * step);
}

export function ScoreLine({ data, baseScore }: ScoreLineProps) {
  const ticks = axisTicks([baseScore, ...data.map((p) => p.score)]);

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 8, right: 14, left: -20, bottom: 0 }}>
        <CartesianGrid stroke="var(--line)" vertical={false} />
        <XAxis
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={tick}
          tickFormatter={(key: string) => (key === "M0" ? "Start" : key.slice(1))}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={tick}
          ticks={ticks}
          domain={[ticks[0], ticks[ticks.length - 1]]}
        />
        <Tooltip content={<PointTooltip />} cursor={{ stroke: "var(--field)" }} />
        <ReferenceLine y={baseScore} stroke="var(--field)" strokeDasharray="4 4" strokeWidth={1.5} />
        <Line
          type="linear"
          dataKey="score"
          stroke="var(--mut)"
          strokeWidth={2}
          dot={<PointDot />}
          activeDot={{ r: 7, fill: "var(--ink)", stroke: "var(--ground)", strokeWidth: 2 }}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
