import "server-only";

import { getToken } from "@/lib/services/sessionService";
import { apiUrl } from "./types";

export async function placeBid(
  auctionId: string,
  amountInCents: number,
): Promise<{ success: boolean; message: string }> {
  const token = await getToken();

  if (!token) {
    return { success: false, message: "Please log in first." };
  }

  try {
    const response = await fetch(`${apiUrl}/auctions/${auctionId}/bids`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ amountInCents: amountInCents }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        success: false,
        message: errorData.message || "Failed to place bid.",
      };
    }

    return { success: true, message: "Bid placed successfully." };
  } catch (error) {
    console.log("Error placing bid:", error);
    return {
      success: false,
      message: "An error occurred while placing the bid.",
    };
  }
}
