import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Gavel, Trophy, UserRound } from "lucide-react";
import type { Auction } from "@/lib/services/auctionsService";
import { formatPrice } from "@/lib/auctionsUtils";
import AuctionStatusBadge from "../AuctionStatusBadge";
import WatchlistButton from "./WatchlistButton";
import AuctionTimeLeft from "./AuctionTimeLeft";

type AuctionListCardProps = {
  auction: Auction;
};

export function AuctionListCard({ auction }: AuctionListCardProps) {
  const auctionUrl = `/auctions/${auction.id}`;

  const isEditable = auction.status === "open";
  const currentPrice =
    auction.currentPriceInCents > 0
      ? auction.currentPriceInCents
      : auction.startingPriceInCents;

  return (
    <Card className="group overflow-hidden rounded-xl border-border/70 transition-all hover:border-primary/40 hover:shadow-md">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        {/* Product Image */}
        <Link href={auctionUrl} className="shrink-0">
          <div className="flex aspect-[4/3] w-full items-center justify-center rounded-lg bg-gradient-to-br from-brand/20 to-muted sm:w-36">
            <span className="text-5xl transition-transform group-hover:scale-110">
              🕹️
            </span>
          </div>
        </Link>

        {/* Auction Information */}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <AuctionStatusBadge status={auction.status} />

            <span className="text-xs text-muted-foreground">
              <UserRound className="mr-1 inline size-3.5" />
              {auction.seller}
            </span>
          </div>

          <Link href={auctionUrl}>
            <h3 className="text-lg font-bold transition-colors group-hover:text-primary">
              {auction.title}
            </h3>
          </Link>

          <p className="line-clamp-2 text-sm text-muted-foreground">
            {auction.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Gavel className="size-3.5" />
              {auction.bidCount} bids
            </span>

            <span className="flex items-center gap-1">
              <AuctionTimeLeft endsAt={auction.endsAt} />
            </span>
            {auction.status === "closed" && (
              <span className="flex items-center gap-1">
                <Trophy className="size-3.5" />
                {auction.winner ?? "nobody bids"}
              </span>
            )}
          </div>
        </div>

        {/* Pricing and Actions */}
        <div className="flex shrink-0 items-center justify-between gap-4 border-t pt-4 sm:min-w-44 sm:flex-col sm:items-end sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <div className="space-y-1 sm:text-right">
            <p className="text-xs text-muted-foreground">Current bid</p>

            <p className="text-2xl font-extrabold tracking-tight text-primary">
              {formatPrice(currentPrice)}
            </p>

            <p className="text-xs text-muted-foreground">
              Starting at {formatPrice(auction.startingPriceInCents)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <WatchlistButton disabled={!isEditable} />

            <Button size="sm" className="rounded-full">
              <Link href={auctionUrl}>
                View auction
                <ArrowUpRight className="ml-1 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
