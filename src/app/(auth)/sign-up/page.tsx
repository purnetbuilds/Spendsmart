"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { ShimmerButton } from "@/components/ui/shimmer-button";

type Step = "form" | "otp";

function getStrengthColor(len: number) {
  if (len === 0) return "bg-white/[0.08]";
  if (len < 8) return "bg-err-500";
  if (len < 10) return "bg-warn-500";
  if (len < 12) return "bg-pri-400";
  return "bg-pri-500";
}

function getStrengthBars(len: number): number {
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
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [otpLoading, setOtpLoading] = useState(false);

  const isFilled = name.trim() !== "" && email.trim() !== "" && password.trim() !== "" && agreed;
  const strengthBars = getStrengthBars(password.length);
  const strengthColor = getStrengthColor(password.length);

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
      <div className="min-h-[var(--screen-h)] bg-[#09090b] flex flex-col px-6 pt-8 pb-6">
        <button
          onClick={() => setStep("form")}
          aria-label="Back"
        className="mb-5 w-10 h-10 rounded-full border border-white/[0.10] flex items-center justify-center text-white/60 active:scale-95 transition-transform hover:bg-white/[0.05]"
        >
          <ArrowLeft size={18} />
        </button>

        {/* Icon */}
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-pri-500/10 border border-pri-400/20 flex items-center justify-center">
            <Mail size={28} className="text-pri-400" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-white text-center mb-2">
          Check your email
        </h1>
        <p className="text-sm text-white/60 text-center mb-8">
          We sent a code to{" "}
          <span className="font-semibold text-white/70">{email}</span>
        </p>

        <form onSubmit={handleOtpSubmit} className="flex flex-col items-center gap-6">
          <input
            type="tel"
            inputMode="numeric"
            maxLength={6}
            aria-label="6-digit code"
              placeholder="——————"
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
            className={`w-full text-center text-3xl font-bold tracking-[0.4em] py-4 rounded-xl border-2 bg-white/[0.05] text-white placeholder:text-white/15 focus:outline-none transition-colors ${
              otp.length === 6 ? "border-pri-400/60" : "border-white/[0.10]"
            }`}
          />

          {otp.length === 6 && !otpLoading ? (
            <ShimmerButton
              type="submit"
              className="w-full py-4 font-semibold text-base"
              background="rgba(16, 185, 129, 0.12)"
              shimmerColor="#34D399"
              borderRadius="12px"
            >
              Verify & Continue
            </ShimmerButton>
          ) : (
            <button
              type="submit"
              disabled={otp.length !== 6 || otpLoading}
              className="w-full py-4 rounded-xl font-semibold text-base bg-white/[0.05] text-white/60 cursor-not-allowed transition-all"
            >
              {otpLoading ? "Verifying..." : "Verify & Continue"}
            </button>
          )}
        </form>

        <p className="text-sm text-white/60 text-center mt-8">
          Didn&apos;t receive it?{" "}
          <button className="text-pri-400 font-medium">Resend</button>
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-[var(--screen-h)] bg-[#09090b] flex flex-col px-6 pt-8 pb-6">
      <button
        onClick={() => router.back()}
        aria-label="Back"
        className="mb-5 w-10 h-10 rounded-full border border-white/[0.10] flex items-center justify-center text-white/60 active:scale-95 transition-transform hover:bg-white/[0.05]"
      >
        <ArrowLeft size={18} />
      </button>

      <h1 className="text-3xl font-bold text-white mb-1">
        Create account
      </h1>
      <p className="text-sm text-white/60 mb-6">
        Start your financial journey with SpendSmart
      </p>

      {/* Google button */}
      <button className="w-full flex items-center justify-center gap-3 border border-white/[0.10] rounded-xl py-3 mb-5 font-medium text-white/60 text-sm active:scale-95 transition-transform hover:bg-white/[0.04]">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.64 9.20455C17.64 8.56636 17.5827 7.95273 17.4764 7.36364H9V10.845H13.8436C13.635 11.97 13.0009 12.9232 12.0477 13.5614V15.8196H14.9564C16.6582 14.2527 17.64 11.9455 17.64 9.20455Z" fill="#4285F4"/>
          <path d="M9 18C11.43 18 13.4673 17.1941 14.9564 15.8195L12.0477 13.5614C11.2418 14.1014 10.2109 14.4204 9 14.4204C6.65591 14.4204 4.67182 12.8373 3.96409 10.71H0.957275V13.0418C2.43818 15.9832 5.48182 18 9 18Z" fill="#34A853"/>
          <path d="M3.96409 10.71C3.78409 10.17 3.68182 9.59318 3.68182 9C3.68182 8.40682 3.78409 7.83 3.96409 7.29V4.95818H0.957273C0.347727 6.17318 0 7.54773 0 9C0 10.4523 0.347727 11.8268 0.957273 13.0418L3.96409 10.71Z" fill="#FBBC05"/>
          <path d="M9 3.57955C10.3214 3.57955 11.5077 4.03364 12.4405 4.92545L15.0218 2.34409C13.4632 0.891818 11.4259 0 9 0C5.48182 0 2.43818 2.01682 0.957275 4.95818L3.96409 7.29C4.67182 5.16273 6.65591 3.57955 9 3.57955Z" fill="#EA4335"/>
        </svg>
        Continue with Google
      </button>

      <div className="flex items-center gap-3 mb-5">
        <div className="flex-1 h-px bg-white/[0.08]" />
        <span className="text-xs text-white/60">or</span>
        <div className="flex-1 h-px bg-white/[0.08]" />
      </div>

      <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
        {/* Name */}
        <div className="relative">
          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" />
          <input
            type="text"
            aria-label="Full name"
              placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/[0.10] bg-white/[0.05] text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-pri-400/60 transition-colors"
          />
        </div>

        {/* Email */}
        <div className="relative">
          <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" />
          <input
            type="email"
            aria-label="Email"
              placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-white/[0.10] bg-white/[0.05] text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-pri-400/60 transition-colors"
          />
        </div>

        {/* Password */}
        <div className="flex flex-col gap-2">
          <div className="relative">
            <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60" />
            <input
              type={showPassword ? "text" : "password"}
              aria-label="Password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-11 pr-12 py-3.5 rounded-xl border border-white/[0.10] bg-white/[0.05] text-sm text-white placeholder:text-white/60 focus:outline-none focus:border-pri-400/60 transition-colors"
            />
            <button
              type="button"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword((p) => !p)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 active:text-white/60"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          {/* Strength bars */}
          <div className="flex gap-1.5">
            {[1, 2, 3, 4].map((bar) => (
              <div
                key={bar}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  bar <= strengthBars ? strengthColor : "bg-white/[0.08]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Terms checkbox */}
        <button
          type="button"
          role="checkbox"
          aria-checked={agreed}
          onClick={() => setAgreed((a) => !a)}
          className="flex items-start gap-3 text-left"
        >
          <div
            className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
              agreed
                ? "bg-pri-500 border-pri-500"
                : "bg-white/[0.05] border-white/[0.15]"
            }`}
          >
            {agreed && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
          </div>
          <span className="text-xs text-white/60 leading-relaxed">
            I agree to the{" "}
            <span className="text-pri-400 font-medium">Terms of Service</span>{" "}
            and{" "}
            <span className="text-pri-400 font-medium">Privacy Policy</span>
          </span>
        </button>

        {isFilled && !loading ? (
          <ShimmerButton
            type="submit"
            className="w-full py-4 font-semibold text-base mt-2"
            background="rgba(16, 185, 129, 0.12)"
            shimmerColor="#34D399"
            borderRadius="12px"
          >
            Create Account
          </ShimmerButton>
        ) : (
          <button
            type="submit"
            disabled={!isFilled || loading}
            className="w-full py-4 rounded-xl font-semibold text-base bg-white/[0.05] text-white/60 cursor-not-allowed transition-all mt-2"
          >
            {loading ? "Creating account..." : "Create Account"}
          </button>
        )}
      </form>

      <p className="text-sm text-white/60 text-center mt-8">
        Already have an account?{" "}
        <button
          onClick={() => router.push("/sign-in")}
          className="text-pri-400 font-medium"
        >
          Sign In
        </button>
      </p>
    </div>
  );
}
