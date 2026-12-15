import AuctionsList from "./auctions/AuctionsList";
import { DEFAULT_AUCTIONS_PAGE, DEFAULT_AUCTIONS_LIMIT } from "@/lib/constants";
export default function Home() {
  return (
    <AuctionsList page={DEFAULT_AUCTIONS_PAGE} limit={DEFAULT_AUCTIONS_LIMIT} />
  );
}
