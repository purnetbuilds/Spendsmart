import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatPlain } from "@/lib/utils/format";

export interface LedgerEntry {
  label: string;
  /** Positive is money in, negative is money out. */
  amount: number;
  /** Where to see what is behind this row. */
  href?: string;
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
          <th scope="col">Amount</th>
          <th scope="col">Left</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ label, amount, left, href }) => (
          <tr key={label} className={cn(href && "relative", left < 0 && "is-short")}>
            <th scope="row" className={left < 0 ? "!font-bold" : undefined}>
              {/* The link covers its whole row, so it is easy to tap. */}
              {href ? (
                <Link href={href} className="underline decoration-field underline-offset-4 after:absolute after:inset-0">
                  {label}
                </Link>
              ) : (
                label
              )}
            </th>
            <td className="text-mut">{amount > 0 ? "+" : ""}{formatPlain(amount)}</td>
            <td className={cn("!font-bold", left < 0 && "text-over")}>{formatPlain(left)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
