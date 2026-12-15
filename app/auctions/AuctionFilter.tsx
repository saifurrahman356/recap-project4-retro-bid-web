"use client";

import { useState } from "react";
import type { Auction } from "../../lib/services/auctionsService";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AuctionListCard } from "@/components/auctions/AuctionListCard";
export default function AuctionFilter({ auctions }: { auctions: Auction[] }) {
  const [status, setStatus] = useState("all");

  const statusItems = [
    { label: "All", value: "all" },
    { label: "Open", value: "open" },
    { label: "Closed", value: "closed" },
  ];

  const visible =
    status === "all" ? auctions : auctions.filter((d) => d.status === status);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm font-medium text-muted-foreground">
          Filter by status
        </p>

        <Select
          value={status}
          onValueChange={(status) => setStatus(status ?? "all")}
        >
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            {statusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing {visible.length} of {auctions.length} auctions
      </p>

      {visible.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {visible.map((auction) => (
            <AuctionListCard key={auction.id} auction={auction} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed p-10 text-center">
          <p className="font-semibold">No auctions found</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try selecting another status.
          </p>
        </div>
      )}
    </div>
  );
}
