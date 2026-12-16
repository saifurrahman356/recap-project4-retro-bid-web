"use server";

import { createAuction } from "../services/auctionsService";

export async function createAuctionAction(data: {
  title: string;
  description: string;
  startingPriceInCents: number;
  endsAt?: string;
}) {
  return createAuction(data);
}
