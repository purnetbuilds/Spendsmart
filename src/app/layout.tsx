import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import { DeviceFrame } from "@/components/shared/device-frame";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

// latin-ext holds the ₹ sign, so it is preloaded too.
const anek = Anek_Latin({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-anek" });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0B4A38" },
    { media: "(prefers-color-scheme: dark)", color: "#12513F" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://spendsmart-pink.vercel.app"),
  title: "SpendSmart",
  description: "See your real monthly gap, when your EMIs end, and what to do next.",
  openGraph: {
    type: "website",
    url: "/",
    title: "SpendSmart: Money that makes sense",
    description: "See your real monthly gap, when your EMIs end, and what to do next.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SpendSmart: Money that makes sense" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpendSmart: Money that makes sense",
    description: "See your real monthly gap, when your EMIs end, and what to do next.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // The script sets the theme class before React loads, so the two can differ here.
    <html lang="en" className={anek.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <DeviceFrame>
          <div className="max-w-[430px] mx-auto min-h-[var(--screen-h)] bg-ground">
            {children}
          </div>
        </DeviceFrame>
      </body>
    </html>
  );
}
