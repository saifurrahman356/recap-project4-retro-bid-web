import Link from "next/link";
import { getAllAuctions } from "@/lib/services/auctionsService";
import { AuctionListCard } from "@/components/auctions/AuctionListCard";
import AuctionPagination from "@/components/auctions/AuctionPagination";
import { DEFAULT_AUCTIONS_LIMIT, DEFAULT_AUCTIONS_PAGE } from "@/lib/constants";

type Props = {
  page?: number;
  limit?: number;
  status?: "open" | "closed";
};

export default async function AuctionsList({
  page = DEFAULT_AUCTIONS_PAGE,
  limit = DEFAULT_AUCTIONS_LIMIT,
  status = "open",
}: Props) {
  const result = await getAllAuctions(page, limit, status);
  const showingClosed = status === "closed";

  return (
    <main className="container mx-auto space-y-6 py-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Explore Auctions</h1>
          <p className="mt-2 text-muted-foreground">
            Discover interesting items and place your bids.
          </p>
        </div>

        <Link
          href={showingClosed ? "/" : "/?status=closed"}
          role="switch"
          aria-checked={showingClosed}
          aria-label="Show ended auctions"
          className="flex items-center gap-3"
        >
          <span className="text-sm font-medium">Show ended auctions</span>

          <span
            aria-hidden="true"
            className={`relative h-6 w-11 rounded-full transition-colors ${
              showingClosed ? "bg-primary" : "bg-muted"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
                showingClosed ? "translate-x-5" : "translate-x-0.5"
              }`}
            />
          </span>
        </Link>
      </div>

      <div className="space-y-4">
        {result.data.length > 0 ? (
          result.data.map((auction) => (
            <AuctionListCard key={auction.id} auction={auction} />
          ))
        ) : (
          <div className="rounded-xl border border-dashed p-12 text-center">
            <h3 className="text-lg font-semibold">No auctions found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              There are currently no auctions on this page.
            </p>
          </div>
        )}
      </div>

      <AuctionPagination meta={result.meta} status={status} />
    </main>
  );
}
