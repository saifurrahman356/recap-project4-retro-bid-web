"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import type { PaginationMeta } from "@/lib/services/auctionsService";

type AuctionPaginationProps = {
  meta: PaginationMeta;
  status?: "open" | "closed";
};

export default function AuctionPagination({
  meta,
  status = "open",
}: AuctionPaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const { page, totalPages, total, limit } = meta;

  function goToPage(nextPage: number) {
    if (nextPage < 1 || nextPage > totalPages) return;

    const params = new URLSearchParams(searchParams.toString());

    params.set("page", String(nextPage));
    params.set("limit", String(limit));

    if (status === "closed") {
      params.set("status", "closed");
    } else {
      params.delete("status");
    }

    router.push(`/?${params.toString()}`);
  }

  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  if (totalPages <= 1) {
    return (
      <div className="flex items-center justify-between border-t pt-4 text-sm text-muted-foreground">
        <span>
          Showing {start}–{end} of {total} auctions
        </span>
        <span>
          Page {page} of {totalPages}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-muted-foreground">
        Showing{" "}
        <span className="font-semibold text-foreground">
          {start}–{end}
        </span>{" "}
        of <span className="font-semibold text-foreground">{total}</span>{" "}
        auctions
      </div>

      <div className="flex items-center justify-between gap-2 sm:justify-end">
        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(1)}
          disabled={page === 1}
          aria-label="First page"
        >
          <ChevronsLeft className="size-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(page - 1)}
          disabled={page === 1}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" />
        </Button>

        <span className="min-w-24 text-center text-sm font-medium">
          Page {page} of {totalPages}
        </span>

        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(page + 1)}
          disabled={page === totalPages}
          aria-label="Next page"
        >
          <ChevronRight className="size-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={() => goToPage(totalPages)}
          disabled={page === totalPages}
          aria-label="Last page"
        >
          <ChevronsRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
