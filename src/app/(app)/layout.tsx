"use client";

import { useSyncExternalStore } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Home as HomeIcon, BarChart3, CreditCard, Sparkles } from "lucide-react";
import { Star } from "lucide-react";
import { USER } from "@/lib/data/user";
import { DotPattern } from "@/components/ui/dot-pattern";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

const subscribe = () => () => {};

const tabs = [
  { label: "Home", href: "/home", icon: HomeIcon },
  { label: "Spend", href: "/spend", icon: BarChart3 },
  { label: "BNPL", href: "/bnpl", icon: CreditCard },
  { label: "Advisor", href: "/advisor", icon: Sparkles },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  // Read in the browser, so the greeting is not frozen at build time.
  const greeting = useSyncExternalStore(subscribe, getGreeting, () => "Hello");

  // Advisor locks to the viewport so only the messages scroll and the input stays pinned at the bottom.
  const isAdvisor = pathname.includes("/advisor");

  return (
    <div className={`relative flex flex-col bg-n-950 overflow-hidden ${isAdvisor ? "h-[var(--screen-h)]" : "min-h-[var(--screen-h)]"}`}>
      <DotPattern className="absolute inset-0 opacity-[0.25] text-white [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,transparent_30%,black_100%)]" />
      {/* Header */}
      <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-n-950 border-b border-white/[0.07] px-5 pt-12 pb-5">
        <div className="flex items-center justify-between">
          {/* Left: avatar + greeting */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/profile")}
              aria-label="Open profile"
              className="w-10 h-10 rounded-full overflow-hidden shadow-md active:scale-95 transition-transform"
            >
              <img src="/profile.jpg" alt={USER.name} className="w-full h-full object-cover" />
            </button>
            <div>
              <p className="font-body text-xs text-n-0/60">{greeting}</p>
              <p className="font-display text-base font-bold text-n-0 leading-tight">
                {USER.name}
              </p>
            </div>
          </div>

          {/* Right: credit score badge */}
          <div aria-label={`Credit score ${USER.creditScore}, ${USER.scoreChange < 0 ? "down" : "up"} ${Math.abs(USER.scoreChange)} this month`} role="img" className="flex items-center gap-1.5 bg-n-0/10 border border-n-0/20 rounded-full px-3 py-1.5">
            <Star size={12} className="text-warn-400 fill-warn-400" />
            <span className="font-display text-sm font-bold text-n-0">
              {USER.creditScore}
            </span>
            <span className={`font-body text-xs font-medium ${USER.scoreChange < 0 ? "text-ora-400" : "text-pri-300"}`}>
              {USER.scoreChange > 0 ? "+" : "−"}{Math.abs(USER.scoreChange)}
            </span>
          </div>
        </div>
      </header>

      {/* Content area */}
      <main
        className={`relative z-10 flex-1 mt-[104px] pb-20 ${
          isAdvisor ? "overflow-hidden min-h-0 flex flex-col" : "overflow-y-auto"
        }`}
      >
        {children}
      </main>

      {/* Bottom tab bar */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 bg-n-950/95 backdrop-blur-md border-t border-white/[0.07]">
        <div className="flex items-center justify-around px-2 py-2">
          {tabs.map(({ label, href, icon: Icon }) => {
            const isActive = pathname === href;
            return (
              <button
                key={href}
                aria-current={isActive ? "page" : undefined}
                onClick={() => router.push(href)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl active:scale-95 transition-all duration-200 ${
                  isActive ? "bg-white/[0.08]" : "hover:bg-white/[0.04]"
                }`}
              >
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 2}
                  className={isActive ? "text-pri-400" : "text-white/60"}
                />
                <span
                  className={`font-body text-[10px] font-medium ${
                    isActive ? "text-pri-400" : "text-white/60"
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
