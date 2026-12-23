import { cn } from "@/lib/utils";
import { formatPlain } from "@/lib/utils/format";

export interface LedgerEntry {
  label: string;
  /** Positive is money in, negative is money out. */
  amount: number;
}

/** A passbook page: each row shows what is left after it. Rows that end below zero are marked. */
export function BalanceLedger({ entries, caption }: { entries: LedgerEntry[]; caption: string }) {
  const rows = entries.map((entry, i) => ({
    ...entry,
    left: entries.slice(0, i + 1).reduce((sum, e) => sum + e.amount, 0),
  }));

  return (
    <table className="ledger">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Where it went</th>
          <th scope="col">₹</th>
          <th scope="col">Left</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, amount, left }) => (
          <tr key={label} className={left < 0 ? "is-short" : undefined}>
            <th scope="row" className={left < 0 ? "!font-bold" : undefined}>{label}</th>
            <td className="text-mut">{amount > 0 ? "+" : ""}{formatPlain(amount)}</td>
            <td className={cn("!font-bold", left < 0 && "text-over")}>{formatPlain(left)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
