import Link from "next/link";
import { PackageX } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
      <PackageX className="h-14 w-14 text-[#d85b45]" />

      <h2 className="text-3xl font-bold text-[#315b45]">Auction not found</h2>

      <p className="text-muted-foreground">
        The auction you are looking for does not exist.
      </p>

      <Button className="mt-2 bg-[#315b45] hover:bg-[#244735]">
        <Link href="/auctions">Back to auctions</Link>
      </Button>
    </div>
  );
}
