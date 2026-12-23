"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthPage } from "@/components/auth/auth-page";
import { Field, PasswordField } from "@/components/auth/field";
import { GoogleButton } from "@/components/auth/google-button";

export default function SignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const isFilled = email.trim() !== "" && password.trim() !== "";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isFilled) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    router.push("/home");
  }

  return (
    <AuthPage title="Welcome back" intro="Sign in to your SpendSmart account." onBack={() => router.back()}>
      <GoogleButton />
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Field label="Email" type="email" autoComplete="email" value={email} onChange={setEmail} />
        <PasswordField label="Password" autoComplete="current-password" value={password} onChange={setPassword} />
        <button type="button" className="self-start -mt-2 font-semibold text-good">
          Forgot password?
        </button>
        <button type="submit" disabled={!isFilled || loading} className="btn">
          {loading ? "Signing in" : "Sign in"}
        </button>
      </form>
      <p className="mt-6 text-mut">
        New here?{" "}
        <Link href="/sign-up" className="inline-flex items-center min-h-11 font-semibold text-good">
          Create an account
        </Link>
      </p>
    </AuthPage>
  );
}
