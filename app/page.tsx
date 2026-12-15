import { Suspense } from "react";
import AuctionsList from "./auctions/AuctionsList";
import { DEFAULT_AUCTIONS_PAGE, DEFAULT_AUCTIONS_LIMIT } from "@/lib/constants";

type Props = {
  searchParams: Promise<{
    page?: string;
    status?: string;
  }>;
};

async function AuctionsContent({ searchParams }: Props) {
  const params = await searchParams;

  return (
    <AuctionsList
      page={Math.max(1, Number(params.page) || DEFAULT_AUCTIONS_PAGE)}
      limit={DEFAULT_AUCTIONS_LIMIT}
      status={params.status === "closed" ? "closed" : "open"}
    />
  );
}

export default function Home({ searchParams }: Props) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto py-8">Loading auctions...</div>
      }
    >
      <AuctionsContent searchParams={searchParams} />
    </Suspense>
  );
}
