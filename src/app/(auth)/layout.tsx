import type { Viewport } from "next";
import { Geist } from "next/font/google";

const geist = Geist({ subsets: ["latin"] });

export const viewport: Viewport = { themeColor: "#09090b" };

/** The way in: always dark and in its own typeface, so it stands apart from the app behind it. */
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${geist.className} scheme-dark normal-nums`}>{children}</div>;
}
