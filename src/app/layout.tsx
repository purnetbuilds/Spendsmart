import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://spendsmart-pink.vercel.app"),
  title: "SpendSmart",
  description: "Track spending, manage BNPL plans, get AI insights — built for India.",
  openGraph: {
    type: "website",
    url: "/",
    title: "SpendSmart — Money that makes sense",
    description: "Track spending, manage BNPL plans, get AI insights — built for India.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SpendSmart — Money that makes sense" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SpendSmart — Money that makes sense",
    description: "Track spending, manage BNPL plans, get AI insights — built for India.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${GeistSans.variable} dark`}>
      <body className="bg-[#09090b]">
        <div className="max-w-[430px] mx-auto min-h-[100dvh] bg-[#09090b]">
          {children}
        </div>
      </body>
    </html>
  );
}
