import { cn } from "@/lib/utils";

interface SegmentedProps<T extends string | number> {
  label: string;
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  columns?: 2 | 3;
}

/** A row of choices where one is always picked. */
export function Segmented<T extends string | number>({ label, options, value, onChange, columns = 3 }: SegmentedProps<T>) {
  return (
    <div role="group" aria-label={label} className={cn("grid gap-2", columns === 2 ? "grid-cols-2" : "grid-cols-3")}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            "min-h-12 pt-1 whitespace-nowrap rounded-ui border-[1.5px] font-semibold",
            option.value === value ? "bg-action border-action text-on-action" : "border-field text-ink"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
