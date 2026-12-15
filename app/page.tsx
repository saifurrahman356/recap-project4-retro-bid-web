import AuctionsList from "./auctions/AuctionsList";

export default function Home() {
  return <AuctionsList page={1} limit={3} />;
}
