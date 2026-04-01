import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ExpenseIQ — Track Smarter",
  icons: {
    icon: "/favicon.ico", // make sure this file is replaced
  },
  description:
    "Track expenses, visualize spending, and master your finances with ExpenseIQ.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${cormorant.variable} ${dmSans.variable} min-h-screen bg-obsidian font-sans`}
      >
        {children}
        <Toaster
          theme="dark"
          position="top-center"
          toastOptions={{
            classNames: {
              toast:
                "bg-obsidian/95 border border-gold/25 text-white backdrop-blur-xl",
              success: "border-teal/40",
              error: "border-red-500/40",
            },
          }}
        />
      </body>
    </html>
  );
}
