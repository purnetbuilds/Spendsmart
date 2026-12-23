"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Segmented } from "@/components/passbook/segmented";
import { USER } from "@/lib/data/user";
import { readTheme, saveTheme, watchTheme, type ThemeChoice } from "@/lib/theme";

const THEMES: { value: ThemeChoice; label: string }[] = [
  { value: "auto", label: "Automatic" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const menuSections = [
  {
    title: "Account",
    items: [
      { label: "Personal info", sub: "Name, email, phone" },
      { label: "Privacy and security", sub: "PIN, biometrics" },
      { label: "Notifications", sub: "Alerts and reminders" },
    ],
  },
  {
    title: "Finance",
    items: [
      { label: "Linked accounts", sub: "Banks and cards" },
      { label: "Budget goals", sub: "Set monthly limits" },
      { label: "Rewards and perks", sub: "Cashback and offers" },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Help centre", sub: "FAQs and guides" },
      { label: "Contact us", sub: "Chat or email" },
    ],
  },
];

export default function ProfilePage() {
  const router = useRouter();
  const theme = useSyncExternalStore(watchTheme, readTheme, () => "auto" as ThemeChoice);

  return (
    <>
      <section className="bg-jacket text-on-jacket px-5 pt-3 pb-6 flex items-center gap-4">
        <Image src="/profile.jpg" alt="" width={144} height={144} className="size-[72px] rounded-full object-cover" />
        <div className="min-w-0">
          <h1 className="text-[34px] leading-none font-bold font-stretch-[84%]">{USER.name}</h1>
          <p className="mt-1.5 text-on-jacket-mut">purnet@example.com</p>
        </div>
      </section>

      <section className="px-5 pt-6">
        <h2 className="text-head font-bold mb-3">Appearance</h2>
        <Segmented label="Appearance" options={THEMES} value={theme} onChange={saveTheme} />
        <p className="mt-2.5 text-note text-mut">Automatic follows your phone&apos;s setting.</p>
      </section>

      {menuSections.map((section) => (
        <section key={section.title} className="px-5 pt-8">
          <h2 className="text-head font-bold mb-2">{section.title}</h2>
          <ul className="border-t border-line">
            {section.title === "Finance" && (
              <li className="border-b border-line">
                <Link href="/bnpl?tab=score" className="min-h-[60px] py-2.5 flex items-center gap-3">
                  <span className="flex-1">
                    <span className="block font-semibold">Credit score</span>
                    <span className="block text-note text-mut">
                      {USER.scoreChange < 0 ? "Down" : "Up"} {Math.abs(USER.scoreChange)} this month
                    </span>
                  </span>
                  <span className="font-bold">{USER.creditScore}</span>
                  <ChevronRight size={18} className="text-mut" />
                </Link>
              </li>
            )}
            {section.items.map((item) => (
              <li key={item.label} className="border-b border-line">
                <button className="w-full min-h-[60px] py-2.5 flex items-center gap-3 text-left">
                  <span className="flex-1">
                    <span className="block font-semibold">{item.label}</span>
                    <span className="block text-note text-mut">{item.sub}</span>
                  </span>
                  <ChevronRight size={18} className="text-mut" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="px-5 pt-8 pb-7">
        <button onClick={() => router.push("/")} className="btn btn-line">
          Sign out
        </button>
        <p className="mt-4 text-note text-mut">SpendSmart is a portfolio demo with sample data.</p>
      </div>
    </>
  );
}
