import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cherry_Bomb_One, Geist } from "next/font/google";
import Link from "next/link";

import { ThemeProvider } from "@/components/ThemeProvider";

import { cn } from "@/lib/utils";
import AppHeader from "@/components/AppHeader";

import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
});

const cherryBomb = Cherry_Bomb_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cherry-bomb",
});

export const metadata: Metadata = {
  title: {
    default: "RetroBid | Online Auction Marketplace",
    template: "%s | RetroBid",
  },
  description:
    "Discover unique items, place bids, and win amazing auctions on RetroBid.",
};

const navigation = [
  { label: "Auctions", href: "/auctions" },
  { label: "My Bids", href: "/my-bids" },
  { label: "Watchlist", href: "/watchlists" },
];

export default async function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={cn(geist.variable, cherryBomb.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <div className="flex min-h-screen flex-col">
            {/* Header */}
            <AppHeader />
            {/* Main Content */}
            <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
              {children}
            </main>

            {/* Footer */}
            <footer className="border-t bg-muted/40">
              <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-7 text-center sm:flex-row sm:text-left">
                <div>
                  <Link href="/" className="font-heading text-lg">
                    RetroBid 🔨
                  </Link>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Discover. Bid. Win.
                  </p>
                </div>

                <div className="flex flex-wrap justify-center gap-5 text-sm text-muted-foreground">
                  <Link href="/auctions" className="hover:text-foreground">
                    Auctions
                  </Link>
                  <Link href="/my-bids" className="hover:text-foreground">
                    My Bids
                  </Link>
                  <Link href="/watchlists" className="hover:text-foreground">
                    Watchlist
                  </Link>
                </div>

                <p className="text-xs text-muted-foreground">
                  © 2026 RetroBid. All rights reserved.
                </p>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
