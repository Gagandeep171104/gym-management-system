import { cn } from "@/lib/utils";
import { MemberStatus } from "../../types/gym";

interface StatusBadgeProps {
  status: MemberStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const classMap: Record<MemberStatus, string> = {
    [MemberStatus.Active]: "status-active",
    [MemberStatus.Expired]: "status-expired",
    [MemberStatus.ExpiringSoon]: "status-expiring",
    [MemberStatus.Inactive]: "status-inactive",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        classMap[status],
        className,
      )}
    >
      {status}
    </span>
  );
}
