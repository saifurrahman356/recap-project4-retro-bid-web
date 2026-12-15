import { AuctionCard } from "@/components/auctions/AuctionCard";
import {
  getAuctionById,
  getBidsByAuctionId,
} from "@/lib/services/auctionsService";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ApiError } from "@/lib/errors/ApiError";
import BidHistory from "@/components/bids/BidHistory";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function AuctionDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<p>Loading auction...</p>}>
      <AuctionDetails params={params} />
    </Suspense>
  );
}

async function AuctionDetails({ params }: Props) {
  const { id } = await params;
  let auction;
  let bids;

  try {
    auction = await getAuctionById(id);
    bids = await getBidsByAuctionId(id);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    if (error instanceof ApiError && error.status === 400) {
      notFound();
    }

    throw error;
  }
  return (
    <main className="mx-auto max-w-5xl py-10">
      <section className="space-y-6">
        <div>
          <h1 className="mt-2 text-3xl font-bold text-[#315b45] md:text-4xl">
            Auction Details for ID: {id}
          </h1>
          <AuctionCard auction={auction} />
          <BidHistory bids={bids} auctionStatus={auction.status} />
        </div>
      </section>
    </main>
  );
}
