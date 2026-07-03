import type { Status } from "@/lib/constants";
import { STATUS_BADGE_CLASS } from "@/lib/ui";

export function StatusBadge({ status }: { status: string }) {
  const cls = STATUS_BADGE_CLASS[status as Status] ?? "bg-gray-200 text-gray-700";
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold whitespace-nowrap ${cls}`}>
      {status}
    </span>
  );
}
