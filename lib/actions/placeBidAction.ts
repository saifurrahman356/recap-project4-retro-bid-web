"use server";

import { placeBid as placeBidService } from "@/lib/services/placeBidService";

export async function placeBidAction(
  auctionId: string,
  amountInCents: number,
): Promise<{ success: boolean; message: string }> {
  return await placeBidService(auctionId, amountInCents);
}
