import { useId } from "react";
import { cn } from "@/lib/utils";

/** Small dots on a 16px grid. The text colour sets the dot colour. */
export function DotPattern({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <pattern id={id} width={16} height={16} patternUnits="userSpaceOnUse">
        <circle cx={1} cy={1} r={1} fill="currentColor" />
      </pattern>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
