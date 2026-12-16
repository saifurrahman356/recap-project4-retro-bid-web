"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

type Props = {
  endsAt: string;
};

export default function AuctionTimeLeft({ endsAt }: Props) {
  const [timeLeft, setTimeLeft] = useState<string>("");

  useEffect(() => {
    const updateTimeLeft = () => {
      const diff = new Date(endsAt).getTime() - Date.now();

      if (diff <= 0) {
        setTimeLeft("Ended");
        return;
      }

      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);

      setTimeLeft(
        days > 0 ? `${days}d ${hours}h left` : `${hours}h ${minutes}m left`,
      );
    };

    updateTimeLeft();

    const interval = setInterval(updateTimeLeft, 60000);

    return () => clearInterval(interval);
  }, [endsAt]);

  return (
    <span className="flex items-center gap-1">
      <Clock className="size-3.5" />
      {timeLeft || "Calculating..."}
    </span>
  );
}
