import { cn } from "cn";

type AuctionStatusProps = {
  status: string;
};

const statusStyles: Record<string, string> = {
  open: "bg-green-100 text-green-700",
  closed: "bg-gray-100 text-gray-700",
  default: "bg-muted text-muted-foreground",
};

export default function AuctionStatusBadge({ status }: AuctionStatusProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize",
        statusStyles[status.toLowerCase()] ?? "bg-gray-100 text-gray-600",
      )}
    >
      {status}
    </span>
  );
}
