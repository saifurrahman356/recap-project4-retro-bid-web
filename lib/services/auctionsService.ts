import "server-only";
import { handleApiError } from "./apiErrorHandler";

const apiUrl = process.env.RETROBID_API_URL ?? "http://localhost:4000";

export type AuctionStatus = "open" | "closed";

export type Auction = {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  endsAt: string;
  createdAt: string;
  seller: string;
  status: AuctionStatus;
  bidCount: number;
  winner: string | null;
};

export type Bid = {
  id: string;
  bidder: string;
  amountInCents: number;
  createdAt: string;
};

export type PaginationMeta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type PagedAuction = {
  data: Auction[];
  meta: PaginationMeta;
};

export async function getAllAuctions(
  page = 1,
  limit = 3,
  status: AuctionStatus = "open",
): Promise<PagedAuction> {
  const response = await fetch(
    `${apiUrl}/auctions?page=${page}&limit=${limit}${status ? `&status=${status}` : ""}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = await response.json();

  console.log(result);

  return result;
}

export async function getAuctionById(id: string): Promise<Auction> {
  const response = await fetch(`${apiUrl}/auctions/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = await response.json();
  console.log(result);
  return result;
}

export async function getBidsByAuctionId(auctionId: string): Promise<Bid[]> {
  const response = await fetch(`${apiUrl}/auctions/${auctionId}/bids`, {
    cache: "no-store",
  });

  if (!response.ok) {
    await handleApiError(response);
  }

  const result = await response.json();
  console.log(result);
  return result;
}
