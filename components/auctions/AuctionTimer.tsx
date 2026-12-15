"use client";

import { useEffect, useRef, useState } from "react";
import { Clock, Trophy, Gavel } from "lucide-react";
import { formatPrice } from "@/lib/auctionsUtils";

import type { AuctionStatus } from "@/lib/services/auctionsService";
import { useRouter } from "next/navigation";

type AuctionTimerProps = {
  endsAt: string;
  status: AuctionStatus;
  bidCount: number;
  winner: string | null;
  winningBidInCents: number | null;
};

function getRemainingTime(milliseconds: number): {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
} {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

export default function AuctionTimer({
  endsAt,
  status,
  bidCount,
  winner,
  winningBidInCents,
}: AuctionTimerProps) {
  const [now, setNow] = useState<number | null>(null);
  const router = useRouter();
  const hasRefreshed = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (now === null || status !== "open") return;

    const endTime = new Date(endsAt).getTime();

    if (now >= endTime && !hasRefreshed.current) {
      hasRefreshed.current = true;
      router.refresh();
    }
  }, [now, endsAt, status, router]);

  const remaining = new Date(endsAt).getTime() - (now ?? 0);

  const isEnded = status !== "open" || (now !== null && remaining <= 0);

  if (isEnded) {
    if (bidCount === 0) {
      return (
        <div className="flex items-center gap-3 rounded-xl  bg-muted/40 p-4">
          <Clock className="size-6 text-muted-foreground" />
          <div>
            <p className="font-semibold">Auction ended</p>
            <p className="text-sm text-muted-foreground">
              This auction ended without bids.
            </p>
          </div>
        </div>
      );
    }

    if (winner) {
      return (
        <div className="flex items-center gap-3 rounded-xl p-4">
          <Trophy className="size-7 text-yellow-500" />
          <div>
            <p className="font-semibold">Auction winner</p>
            <p className="text-sm text-muted-foreground">
              {winner}
              {winningBidInCents !== null &&
                ` · ${formatPrice(winningBidInCents)}`}
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="flex items-center gap-3 rounded-xl border bg-muted/40 p-4">
        <Gavel className="size-6 text-muted-foreground" />
        <div>
          <p className="font-semibold">Auction ended</p>
          <p className="text-sm text-muted-foreground">
            Winner information is being updated.
          </p>
        </div>
      </div>
    );
  }

  if (now === null) {
    return (
      <p className="text-sm text-muted-foreground">Calculating time left...</p>
    );
  }

  const time = getRemainingTime(remaining);

  return (
    <div className="rounded-xl  bg-muted/30 p-4">
      <div className="mb-3 flex items-center gap-1 text-sm font-medium">
        <Clock className="size-2 text-primary" />
        Time remaining
      </div>

      <div className="flex gap-1">
        {[
          { label: "Days", value: time.days },
          { label: "Hours", value: time.hours },
          { label: "Minutes", value: time.minutes },
          { label: "Seconds", value: time.seconds },
        ].map(({ label, value }) => (
          <div
            key={label}
            className="flex min-w-0 flex-1 flex-col items-center rounded-lg bg-background p-3"
          >
            <span className="text-2xl font-bold tabular-nums">
              {String(value).padStart(2, "0")}
            </span>
            <span className="text-xs text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
