import type { Viewport } from "next";

// The browser bar matches the bright cover here, not the green header inside the app.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#3CC79A" },
    { media: "(prefers-color-scheme: dark)", color: "#07231A" },
  ],
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
