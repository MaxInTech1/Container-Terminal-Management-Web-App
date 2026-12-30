import { Badge } from "@/components/ui/badge"
import type { OperationStatus } from "@/lib/types"

const statusStyles: Record<OperationStatus, string> = {
  "in-progress":
    "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-400",
  queued:
    "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  completed:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
}

const statusLabels: Record<OperationStatus, string> = {
  "in-progress": "In progress",
  queued: "Queued",
  completed: "Completed",
}

export function OperationStatusBadge({ status }: { status: OperationStatus }) {
  return (
    <Badge variant="outline" className={`gap-1.5 ${statusStyles[status]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {statusLabels[status]}
    </Badge>
  )
}
