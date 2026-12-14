import { cn } from "cn";

type StatusBadgeProps = {
  status: string;
};

const statusStyles: Record<string, string> = {
  active: "bg-green-100 text-green-700",
  accepted: "bg-blue-100 text-blue-700",
  denied: "bg-red-100 text-red-700",
  fulfilled: "bg-gray-100 text-gray-700",
  default: "bg-muted text-muted-foreground",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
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
