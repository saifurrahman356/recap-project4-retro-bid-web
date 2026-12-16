"use client";

import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

type WatchlistButtonProps = {
  disabled?: boolean;
};

export default function WatchlistButton({ disabled }: WatchlistButtonProps) {
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();

    // TODO: Add to watchlist
  }

  return (
    <Button
      size="icon"
      variant="secondary"
      className="size-9 rounded-full"
      aria-label="Add to watchlist"
      onClick={handleClick}
      disabled={disabled}
    >
      <Heart className="size-4" />
    </Button>
  );
}
