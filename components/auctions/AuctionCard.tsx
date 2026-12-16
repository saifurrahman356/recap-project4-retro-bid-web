import type { Auction } from "@/lib/services/auctionsService";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import AuctionStatusBadge from "@/components/AuctionStatusBadge";
import WatchlistButton from "./WatchlistButton";
import { formatPrice } from "@/lib/auctionsUtils";
import { Gavel, UserRound } from "lucide-react";
import AuctionTimer from "./AuctionTimer";
import AuctionTimeLeft from "./AuctionTimeLeft";

type AuctionCardProps = {
  auction: Auction;
};

export function AuctionCard({ auction }: AuctionCardProps) {
  const auctionUrl = `/auctions/${auction.id}`;

  const isEditable = auction.status === "open";

  return (
    <Card className="group overflow-hidden rounded-2xl border-border/70 bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      {/* Image */}
      <div className="relative">
        <Link href={auctionUrl} className="block">
          <div className="flex aspect-[16/10] items-center justify-center bg-gradient-to-br from-brand/20 via-muted to-brand/10">
            <span className="text-6xl transition-transform duration-300 group-hover:scale-110">
              🕹️
            </span>
          </div>
        </Link>

        <div className="absolute left-4 top-4">
          <AuctionStatusBadge status={auction.status} />
        </div>

        <div className="absolute right-4 top-4">
          <WatchlistButton disabled={!isEditable} />
        </div>
      </div>

      {/* Auction details */}
      <CardHeader className="space-y-2 pb-3">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <UserRound className="size-3.5" />
            {auction.seller}
          </span>

          <span className="flex items-center gap-1">
            <Gavel className="size-3.5" />
            {auction.bidCount} bids
          </span>
        </div>

        <Link href={auctionUrl}>
          <h3 className="line-clamp-1 text-lg font-bold transition-colors group-hover:text-brand">
            {auction.title}
          </h3>
        </Link>

        <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
          {auction.description}
        </p>
      </CardHeader>

      <CardContent className="pb-4">
        <div className="flex items-end justify-between gap-3">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">Current bid</p>
            <p className="text-2xl font-extrabold tracking-tight text-primary">
              {formatPrice(
                auction.currentPriceInCents > 0
                  ? auction.currentPriceInCents
                  : auction.startingPriceInCents,
              )}
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-muted-foreground">Starting price</p>
            <p className="text-sm font-semibold">
              {formatPrice(auction.startingPriceInCents)}
            </p>
          </div>
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between border-t bg-muted/30 px-5 py-0">
        <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <AuctionTimeLeft endsAt={auction.endsAt} />
        </span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <AuctionTimer
            endsAt={auction.endsAt}
            status={auction.status}
            bidCount={auction.bidCount}
            winner={auction.winner}
            winningBidInCents={auction.currentPriceInCents}
          />
        </span>
      </CardFooter>
    </Card>
  );
}
