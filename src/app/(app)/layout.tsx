"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft, ChartNoAxesColumn, CreditCard, House, MessageSquare } from "lucide-react";
import { useToday } from "@/hooks/use-today";
import { USER } from "@/lib/data/user";
import { cn } from "@/lib/utils";
import { monthName } from "@/lib/utils/money";

const tabs = [
  { label: "Home", href: "/home", icon: House },
  { label: "Spend", href: "/spend", icon: ChartNoAxesColumn },
  { label: "EMIs", href: "/bnpl", icon: CreditCard },
  { label: "Advisor", href: "/advisor", icon: MessageSquare },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const today = useToday();

  const isProfile = pathname === "/profile";
  // Advisor locks to the screen so only the messages scroll and the input stays pinned at the bottom.
  const isAdvisor = pathname === "/advisor";
  const title =
    pathname === "/home"
      ? today && monthName(today, 0)
      : isProfile
      ? "Profile"
      : tabs.find((tab) => tab.href === pathname)?.label;

  return (
    <div className={cn("flex flex-col", isAdvisor ? "h-[var(--screen-h)]" : "min-h-[var(--screen-h)]")}>
      <header className="sticky top-0 z-40 flex items-center gap-2 bg-jacket text-on-jacket px-5 pt-[var(--top-gap)]">
        {isProfile && (
          <button onClick={() => router.back()} aria-label="Back" className="-ml-3 size-11 flex items-center justify-center">
            <ArrowLeft size={22} />
          </button>
        )}
        <p className="flex-1 min-h-11 flex items-center font-bold">{title}</p>
        {!isProfile && (
          <Link href="/profile" aria-label="Open profile" className="size-11 rounded-full overflow-hidden border-[1.5px] border-on-jacket-mut">
            <Image src="/profile.jpg" alt="" width={88} height={88} className="size-full object-cover" />
            <span className="sr-only">{USER.name}</span>
          </Link>
        )}
      </header>

      <main className={cn("flex-1 pb-[calc(73px+env(safe-area-inset-bottom))]", isAdvisor && "min-h-0 flex flex-col")}>
        {children}
      </main>

      <nav
        aria-label="Main"
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] z-40 grid grid-cols-4 bg-panel border-t border-line px-2 pt-1.5 pb-[calc(10px+env(safe-area-inset-bottom))]"
      >
        {tabs.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? "page" : undefined}
              className={cn("min-h-14 flex flex-col items-center justify-center gap-1 text-nav", isActive ? "text-ink font-bold" : "text-mut font-medium")}
            >
              <Icon size={22} strokeWidth={isActive ? 2.4 : 1.8} />
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
