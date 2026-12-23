import Link from "next/link";
import { BalanceLedger } from "@/components/passbook/balance-ledger";
import { SHORT_LEDGER } from "@/lib/data/summary";

export default function WelcomePage() {
  return (
    <div className="min-h-[var(--screen-h)] flex flex-col">
      <section className="flex-1 flex flex-col bg-jacket text-on-jacket px-5 pt-[calc(var(--top-gap)+10px)] pb-7">
        <p className="font-bold">SpendSmart</p>
        <h1 className="mt-auto pt-10 hero !text-[clamp(52px,17vw,70px)] !leading-[0.92]">Money that makes sense</h1>
        <p className="mt-4 text-lead text-on-jacket-mut text-pretty">
          See your real monthly gap, when your EMIs end, and what to do next.
        </p>
      </section>
      <BalanceLedger entries={SHORT_LEDGER} caption="A sample month: salary, spending, EMIs and what is left" />
      <div className="px-5 pt-6 pb-7 flex flex-col gap-3">
        <Link href="/sign-up" className="btn">
          Create account
        </Link>
        <Link href="/home" className="btn btn-line">
          Sign in
        </Link>
        <p className="mt-1 text-note text-mut text-pretty">
          A portfolio demo with sample data. You don&apos;t need a bank account.
        </p>
      </div>
    </div>
  );
}
