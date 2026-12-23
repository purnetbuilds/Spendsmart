"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthPage } from "@/components/auth/auth-page";
import { Field, PasswordField } from "@/components/auth/field";
import { GoogleButton } from "@/components/auth/google-button";
import { cn } from "@/lib/utils";

type Step = "form" | "otp";

const STRENGTH = ["", "Too short", "Fair", "Good", "Strong"];

function getStrength(len: number): number {
  if (len === 0) return 0;
  if (len < 8) return 1;
  if (len < 10) return 2;
  if (len < 12) return 3;
  return 4;
}

export default function SignUpPage() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);

  const isFilled = name.trim() !== "" && email.trim() !== "" && password.trim() !== "" && agreed;
  const strength = getStrength(password.length);

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isFilled) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("otp");
  }

  async function handleOtpSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (otp.length !== 6) return;
    setOtpLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setOtpLoading(false);
    router.push("/home");
  }

  if (step === "otp") {
    return (
      <AuthPage
        title="Check your email"
        intro={
          <>
            We sent a code to <strong className="text-on-jacket break-words">{email}</strong>.
          </>
        }
        onBack={() => setStep("form")}
      >
        <form onSubmit={handleOtpSubmit} className="flex flex-col gap-4">
          <Field
            label="6-digit code"
            type="tel"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(value) => setOtp(value.replace(/\D/g, ""))}
            className="h-16 text-[34px] font-bold tracking-[0.3em]"
          />
          <button type="submit" disabled={otp.length !== 6 || otpLoading} className="btn">
            {otpLoading ? "Checking" : "Verify and continue"}
          </button>
        </form>
        <p className="mt-6 text-mut">
          Didn&apos;t get it? <button className="font-semibold text-good">Send it again</button>
        </p>
      </AuthPage>
    );
  }

  return (
    <AuthPage title="Create account" intro="See where your money goes, and when it gets easier." onBack={() => router.back()}>
      <GoogleButton />
      <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
        <Field label="Full name" type="text" autoComplete="name" value={name} onChange={setName} />
        <Field label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
        <div>
          <PasswordField label="Password" autoComplete="new-password" value={password} onChange={setPassword} />
          <div className="mt-2 flex items-center gap-1.5">
            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={cn("h-1.5 flex-1 rounded-[2px]", bar > strength ? "bg-soft" : strength === 1 ? "bg-over-fill" : "bg-good-fill")}
              />
            ))}
            <span aria-live="polite" className={cn("text-right text-note text-mut", strength > 0 && "w-[72px]")}>
              {STRENGTH[strength]}
            </span>
          </div>
        </div>

        <label className="min-h-11 flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 size-5.5 flex-shrink-0 accent-good-fill"
          />
          <span className="text-mut">
            I agree to the <span className="font-semibold text-good">Terms of Service</span> and{" "}
            <span className="font-semibold text-good">Privacy Policy</span>
          </span>
        </label>

        <button type="submit" disabled={!isFilled || loading} className="btn">
          {loading ? "Creating account" : "Create account"}
        </button>
      </form>
      <p className="mt-6 text-mut">
        Already have an account?{" "}
        <Link href="/sign-in" className="inline-flex items-center min-h-11 font-semibold text-good">
          Sign in
        </Link>
      </p>
    </AuthPage>
  );
}
