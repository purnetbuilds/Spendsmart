import { Slider } from "@/components/ui/slider";
import { formatINR } from "@/lib/utils/format";
import { Segmented } from "./segmented";

const TENURES = [3, 6, 12].map((months) => ({ value: months, label: `${months} months` }));

interface PricePickerProps {
  amount: number;
  onAmount: (amount: number) => void;
  tenure: number;
  onTenure: (months: number) => void;
}

/** What it costs, and how long to pay it over. */
export function PricePicker({ amount, onAmount, tenure, onTenure }: PricePickerProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className="text-mut">Price</span>
        <span className="text-[34px] leading-none font-bold">{formatINR(amount)}</span>
      </div>
      <Slider
        aria-label="Price"
        min={10000}
        max={200000}
        step={5000}
        value={[amount]}
        onValueChange={(value) => {
          const next = Array.isArray(value) ? value[0] : value;
          if (typeof next === "number") onAmount(next);
        }}
        className="mb-2"
      />
      <Segmented label="Pay over" options={TENURES} value={tenure} onChange={onTenure} />
    </div>
  );
}
