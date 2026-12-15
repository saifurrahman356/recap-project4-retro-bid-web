import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cherry_Bomb_One, Geist } from "next/font/google";
import Link from "next/link";

import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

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

export default function RootLayout({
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
            <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl">
              <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-brand text-2xl shadow-sm transition-transform group-hover:-rotate-6">
                    🔨
                  </div>

                  <div>
                    <h1 className="font-heading text-2xl text-foreground">
                      RetroBid
                    </h1>
                    <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
                      Bid · Win · Collect
                    </p>
                  </div>
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden items-center gap-2 md:flex">
                  {navigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-2 sm:gap-3">
                  <Link
                    href="/login"
                    className="hidden rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground sm:block"
                  >
                    Sign in
                  </Link>

                  <Link
                    href="/register"
                    className="hidden rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-accent sm:block"
                  >
                    Register
                  </Link>

                  <Link
                    href="/auctions/new"
                    className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
                  >
                    <span className="mr-1">+</span>
                    <span className="hidden sm:inline">Sell an item</span>
                    <span className="sm:hidden">Sell</span>
                  </Link>

                  <ThemeToggle />
                </div>
              </div>

              {/* Mobile Navigation */}
              <nav className="flex items-center justify-center gap-2 border-t px-3 py-2 md:hidden">
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full px-3 py-2 text-xs font-medium text-muted-foreground transition hover:bg-accent hover:text-accent-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </header>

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
