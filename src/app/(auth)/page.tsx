import Link from "next/link";
import { RupeeMark } from "@/components/auth/rupee-mark";

export default function WelcomePage() {
  return (
    <div className="h-[var(--screen-h)] min-h-[520px] flex flex-col overflow-hidden bg-front text-on-front px-5 pt-[calc(var(--top-gap)+24px)] pb-8">
      <RupeeMark className="flex-1 min-h-0 w-full text-front-mark" />
      {/* Sized to its own column, so the name is as wide as the buttons on any screen. */}
      <div className="@container mt-8">
        <h1 className="text-[25cqw] leading-[0.9] font-bold font-stretch-[78%] tracking-[-0.015em] -ml-[1cqw]">SpendSmart</h1>
      </div>
      <p className="mt-3.5 text-head font-medium">Money that makes sense</p>
      <div className="mt-7 flex flex-col gap-3">
        <Link href="/sign-up" className="btn btn-front">
          Create account
        </Link>
        <Link href="/home" className="btn btn-front-line">
          Sign in
        </Link>
      </div>
    </div>
  );
}
