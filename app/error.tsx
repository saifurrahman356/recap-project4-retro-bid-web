"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { AlertCircle, RefreshCw } from "lucide-react";

type Props = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function AuctionError({ error, reset }: Props) {
  const router = useRouter();

  useEffect(() => {
    console.error("Auction page error:", error);
  }, [error]);

  useEffect(() => {
    router.refresh();
  }, [router]);

  return (
    <main className="container mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="mb-5 rounded-full bg-destructive/10 p-4">
        <AlertCircle className="size-10 text-destructive" />
      </div>

      <h1 className="text-2xl font-bold">Unable to load this auction</h1>

      <p className="mt-2 max-w-md text-muted-foreground">
        RetroBid is temporarily unavailable. Please check your connection and
        try again.
      </p>

      <Button onClick={reset} className="mt-6 gap-2">
        <RefreshCw className="size-4" />
        Try again
      </Button>
    </main>
  );
}
