import "server-only";

const apiUrl = process.env.RETROBID_API_URL ?? "http://localhost:4000";

export type Auction = {
  id: string;
  title: string;
  description: string;
  startingPriceInCents: number;
  currentPriceInCents: number;
  endsAt: string;
  createdAt: string;
  seller: string;
  status: string;
  bidCount: number;
  winner: string | null;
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
  status = "open",
): Promise<PagedAuction> {
  const response = await fetch(
    `${apiUrl}/auctions?page=${page}&limit=${limit}${status ? `&status=${status}` : ""}`,
    {
      cache: "no-store",
    },
  );

  if (!response.ok) {
    throw new Error(
      `Failed to fetch auctions: ${response.status} ${response.statusText}`,
    );
  }

  const result = await response.json();

  console.log(result);

  return result;
}

export async function getAuctionById(id: string): Promise<Auction> {
  const response = await fetch(`${apiUrl}/auctions/${id}`, {
    cache: "no-store",
  });

  if (response.status === 404) {
    throw new Error("AUCTION_NOT_FOUND");
  }

  if (!response.ok) {
    throw new Error(
      `Failed to fetch auction: ${response.status} ${response.statusText}`,
    );
  }

  const result = await response.json();
  console.log(result);
  return result;
}
