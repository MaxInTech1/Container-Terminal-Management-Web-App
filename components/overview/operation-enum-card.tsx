import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { getOperationInfo } from "@/lib/operation-catalog"
import { allOperations, operationHref } from "@/lib/operations"
import type { OperationRecord } from "@/lib/types"
import { countActive } from "@/lib/yard-queries"

/** Grid of all 12 operation enum values, with counts and links. */
export function OperationEnumCard({ records }: { records: OperationRecord[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Operation enum</CardTitle>
        <CardDescription>
          All {allOperations.length} operation types from the class diagram
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allOperations.map((operation) => {
          const info = getOperationInfo(operation)
          return (
            <Link
              key={operation}
              href={operationHref(operation)}
              className="group flex items-center gap-2 rounded-md border p-2 transition-colors hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <info.icon className="size-3.5 shrink-0 text-muted-foreground" />
              <div className="grid min-w-0 flex-1 leading-tight">
                <span className="truncate font-mono text-[0.625rem] text-muted-foreground">
                  {operation}
                </span>
                <span className="truncate font-medium">{info.title}</span>
              </div>
              <Badge variant="secondary" className="tabular-nums">
                {countActive(records, operation)}
              </Badge>
            </Link>
          )
        })}
      </CardContent>
    </Card>
  )
}
