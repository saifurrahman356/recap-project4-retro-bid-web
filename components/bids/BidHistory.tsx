import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Bid } from "@/lib/services/auctionsService";
import { formatPrice } from "@/lib/auctionsUtils";
import { Gavel, Trophy } from "lucide-react";

type BidHistoryProps = {
  bids: Bid[];
  auctionStatus: string;
};

export default function BidHistory({ bids, auctionStatus }: BidHistoryProps) {
  const sortedBids = [...bids].sort(
    (a, b) => b.amountInCents - a.amountInCents,
  );

  const highestBidId = sortedBids[0]?.id;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Gavel className="size-5" />
          Bid history ({bids.length})
        </CardTitle>
      </CardHeader>

      <CardContent>
        {bids.length === 0 && auctionStatus === "open" ? (
          <p className="py-6 text-center text-sm text-muted-foreground">
            No bids yet. Be the first to place a bid!
          </p>
        ) : (
          <div className="space-y-3">
            {sortedBids.map((bid) => {
              const isHighest = bid.id === highestBidId;

              return (
                <div
                  key={bid.id}
                  className={`flex items-center justify-between gap-4 rounded-lg border p-4 ${
                    isHighest ? "border-primary/40 bg-primary/5" : ""
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                      {isHighest ? (
                        <Trophy className="size-4 text-yellow-500" />
                      ) : (
                        <Gavel className="size-4 text-muted-foreground" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-medium">
                        {bid.bidder}
                        {isHighest && (
                          <span className="ml-2 text-xs text-primary">
                            Highest bid
                          </span>
                        )}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {new Date(bid.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <p className="shrink-0 font-bold">
                    {formatPrice(bid.amountInCents)}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
