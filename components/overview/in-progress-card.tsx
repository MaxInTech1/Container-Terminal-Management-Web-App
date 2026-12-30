import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { formatDetails } from "@/lib/format"
import { getOperationInfo } from "@/lib/operation-catalog"
import type { OperationRecord } from "@/lib/types"
import { filterByStatus } from "@/lib/yard-queries"

/** Compact list of every operation currently in progress. */
export function InProgressCard({ records }: { records: OperationRecord[] }) {
  const active = filterByStatus(records, "in-progress")

  return (
    <Card>
      <CardHeader>
        <CardTitle>In progress now</CardTitle>
        <CardDescription>
          {active.length} active yard operations
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-3">
        {active.map((record) => {
          const info = getOperationInfo(record.operation)
          return (
            <div key={record.id} className="flex items-start gap-2.5">
              <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
                <info.icon className="size-3.5" />
              </div>
              <div className="grid min-w-0 flex-1 gap-0.5 leading-tight">
                <span className="flex items-center gap-1.5 font-medium">
                  {info.title}
                  <span className="font-mono text-[0.625rem] font-normal text-muted-foreground">
                    {record.operation}
                  </span>
                </span>
                <span className="truncate font-mono text-[0.625rem] text-muted-foreground">
                  {record.reference}
                </span>
                <span className="truncate text-muted-foreground">
                  {record.operator} ·{" "}
                  {formatDetails(record, info.detailKeys.slice(0, 1))}
                </span>
              </div>
              <span className="shrink-0 text-muted-foreground tabular-nums">
                {record.started}
              </span>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
