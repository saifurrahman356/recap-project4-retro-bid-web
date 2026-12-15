import { getAllAuctions } from "@/lib/services/auctionsService";
import { AuctionListCard } from "@/components/auctions/AuctionListCard";
import AuctionPagination from "@/components/auctions/AuctionPagination";
import { DEFAULT_AUCTIONS_LIMIT, DEFAULT_AUCTIONS_PAGE } from "@/lib/constants";

type Props = {
  page?: number;
  limit?: number;
};

export default async function AuctionsList({
  page = DEFAULT_AUCTIONS_PAGE,
  limit = DEFAULT_AUCTIONS_LIMIT,
}: Props) {
  const result = await getAllAuctions(page, limit);

  return (
    <main className="container mx-auto space-y-6 py-8">
      <div>
        <h1 className="text-3xl font-bold">Explore Auctions</h1>
        <p className="mt-2 text-muted-foreground">
          Discover interesting items and place your bids.
        </p>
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

      <AuctionPagination meta={result.meta} />
    </main>
  );
}
