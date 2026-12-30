import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card"
import { getOperationInfo } from "@/lib/operation-catalog"
import { Operation, operationHref } from "@/lib/operations"
import type { OperationRecord } from "@/lib/types"
import {
  countActive,
  countByStatus,
  getActiveLiftOnTrucks,
} from "@/lib/yard-queries"

// The four operations highlighted at the top of the overview.
const summaryOperations: Operation[] = [
  Operation.MOVE,
  Operation.LIFT_ON,
  Operation.LIFT_OFF_FULL,
  Operation.HOUSEKEEPING,
]

/** Clickable count cards for the main yard operations. */
export function OperationSummaryCards({
  records,
}: {
  records: OperationRecord[]
}) {
  const liftOnTrucks = getActiveLiftOnTrucks(records)
  const liftOffFullRecords = records.filter(
    (record) => record.operation === Operation.LIFT_OFF_FULL
  )

  function getHint(operation: Operation): string {
    switch (operation) {
      case Operation.MOVE:
        return "Across blocks A–C"
      case Operation.LIFT_ON:
        return `${liftOnTrucks.length} trucks loading now`
      case Operation.LIFT_OFF_FULL:
        return `${countByStatus(liftOffFullRecords, "queued")} queued at gate`
      case Operation.HOUSEKEEPING:
        return "Blocks B-03 & C-01"
      default:
        return ""
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {summaryOperations.map((operation) => {
        const info = getOperationInfo(operation)
        return (
          <Link
            key={operation}
            href={operationHref(operation)}
            className="group block rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            <Card className="h-full transition-colors group-hover:bg-muted/40">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardDescription>{info.title}</CardDescription>
                <div className="flex size-7 items-center justify-center rounded-md bg-muted text-muted-foreground">
                  <info.icon className="size-3.5" />
                </div>
              </CardHeader>
              <CardContent className="grid gap-0.5">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-semibold tabular-nums">
                    {countActive(records, operation)}
                  </span>
                  <ArrowUpRight className="size-3.5 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
                <span className="text-muted-foreground">
                  {getHint(operation)}
                </span>
              </CardContent>
            </Card>
          </Link>
        )
      })}
    </div>
  )
}
