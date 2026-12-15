import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <SearchX className="h-16 w-16 text-muted-foreground" />

      <h1 className="text-3xl font-bold">Auction not found</h1>

      <p className="text-muted-foreground">
        This auction may have been removed or the link is incorrect.
      </p>

      <Link href="/" className="inline-flex">
        <Button>Browse auctions</Button>
      </Link>
    </main>
  );
}
