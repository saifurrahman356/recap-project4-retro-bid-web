import { Suspense } from "react";
import Link from "next/link";

import { ThemeToggle } from "@/components/ThemeToggle";
import { getCurrentUser } from "@/lib/services/sessionService";
import { logout } from "@/lib/services/logout";

const navigation = [
  { label: "Auctions", href: "/auctions" },
  { label: "My Bids", href: "/my-bids" },
  { label: "Watchlist", href: "/watchlists" },
];

async function HeaderActions() {
  const user = await getCurrentUser();

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {user ? (
        <>
          <span className="hidden text-sm font-semibold sm:block">
            {user.username}
          </span>

          <form action={logout}>
            <button
              type="submit"
              className="rounded-full border px-4 py-2 text-sm font-semibold transition hover:bg-accent"
            >
              Sign out
            </button>
          </form>
        </>
      ) : (
        <>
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
            Sign up
          </Link>
        </>
      )}

      <Link
        href="/auctions/new"
        className="rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-90"
      >
        <span className="mr-1">+</span>
        <span className="hidden sm:inline">Sell an item</span>
        <span className="sm:hidden">Sell</span>
      </Link>
    </div>
  );
}

function HeaderActionsFallback() {
  return (
    <div className="flex items-center gap-2">
      <Link href="/login">Sign in</Link>
      <Link href="/register">Sign up</Link>
    </div>
  );
}

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-xl bg-brand text-2xl shadow-sm transition-transform group-hover:-rotate-6">
            🔨
          </div>

          <div>
            <h1 className="font-heading text-2xl text-foreground">RetroBid</h1>
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-muted-foreground">
              Bid · Win · Collect
            </p>
          </div>
        </Link>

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

        <div className="flex items-center gap-2 sm:gap-3">
          <Suspense fallback={<HeaderActionsFallback />}>
            <HeaderActions />
          </Suspense>

          <ThemeToggle />
        </div>
      </div>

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
  );
}
