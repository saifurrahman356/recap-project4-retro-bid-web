"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "../ui/button";

import { formatPrice } from "@/lib/auctionsUtils";
import type { Bid } from "@/lib/services/auctionsService";
import { bidSchema, type BidFormValues } from "@/lib/validations/bidValidation";
import { placeBidAction } from "@/lib/actions/placeBidAction";
import { Gavel, PlusCircle, Trophy, X } from "lucide-react";

type BidHistoryProps = {
  bids: Bid[];
  auctionStatus: string;
  auctionId: string;
  seller: string;
  currentUser?: string | null;
  currentPriceInCents: number;
  startingPriceInCents: number;
};

export default function BidHistory({
  bids,
  auctionStatus,
  auctionId,
  seller,
  currentUser,
  currentPriceInCents,
  startingPriceInCents,
}: BidHistoryProps) {
  const router = useRouter();

  const [showForm, setShowForm] = useState(false);
  const [serverError, setServerError] = useState("");
  const [isPending, startTransition] = useTransition();

  const minimumBidInCents =
    currentPriceInCents === 0
      ? startingPriceInCents
      : Math.max(currentPriceInCents, startingPriceInCents) + 1;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<BidFormValues>({
    resolver: zodResolver(bidSchema),
    defaultValues: {
      amount: "",
    },
  });

  const sortedBids = [...bids].sort(
    (a, b) => b.amountInCents - a.amountInCents,
  );

  const highestBidId = sortedBids[0]?.id;

  const isCurrentUserSeller = currentUser === seller;

  const canPlaceBid =
    auctionStatus === "open" && !!currentUser && !isCurrentUserSeller;

  const onSubmit = (values: BidFormValues) => {
    setServerError("");

    const amountInCents = Math.round(Number(values.amount) * 100);

    if (amountInCents < minimumBidInCents) {
      setError("amount", {
        type: "validate",
        message: `Minimum bid is ${formatPrice(minimumBidInCents)}.`,
      });
      return;
    }

    startTransition(async () => {
      const result = await placeBidAction(auctionId, amountInCents);

      if (!result.success) {
        setServerError(result.message);
        return;
      }

      reset();
      setShowForm(false);
      router.refresh();
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2">
          <Gavel className="size-5" />
          Bid history ({bids.length})
        </CardTitle>

        {canPlaceBid && (
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              setShowForm(!showForm);
              setServerError("");
              reset();
            }}
            aria-label="Place a bid"
          >
            {showForm ? (
              <X className="size-5" />
            ) : (
              <PlusCircle className="size-5" />
            )}
          </Button>
        )}
      </CardHeader>

      <CardContent className="space-y-4">
        {showForm && canPlaceBid && (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-3 rounded-lg border p-4"
          >
            <div className="space-y-1">
              <label htmlFor="bid-amount" className="text-sm font-medium">
                Your bid (€)
              </label>

              <Input
                id="bid-amount"
                type="number"
                min={minimumBidInCents / 100}
                step="0.01"
                placeholder="Enter bid amount"
                disabled={isPending}
                {...register("amount")}
              />

              {errors.amount && (
                <p className="text-sm text-destructive">
                  {errors.amount.message}
                </p>
              )}

              <p className="text-xs text-muted-foreground">
                Minimum bid: {formatPrice(minimumBidInCents)}
              </p>
            </div>

            {serverError && (
              <p className="text-sm text-destructive">{serverError}</p>
            )}

            <Button type="submit" className="w-full" disabled={isPending}>
              {isPending ? "Placing bid..." : "Confirm bid"}
            </Button>
          </form>
        )}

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
