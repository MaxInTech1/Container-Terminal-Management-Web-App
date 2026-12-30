"use client"

import * as React from "react"

import { OperationStatusBadge } from "@/components/operation-status-badge"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { formatDetails } from "@/lib/format"
import { getOperationInfo } from "@/lib/operation-catalog"
import { Operation } from "@/lib/operations"
import type { OperationRecord, OperationStatus } from "@/lib/types"
import { countByStatus, filterByStatus } from "@/lib/yard-queries"

type StatusFilter = "all" | OperationStatus

const statusTabs: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "in-progress", label: "In progress" },
  { value: "queued", label: "Queued" },
  { value: "completed", label: "Completed" },
]

/** Status tabs + work queue table for one operation. */
export function OperationQueueTable({
  operation,
  records,
}: {
  operation: Operation
  records: OperationRecord[]
}) {
  const info = getOperationInfo(operation)
  const [statusFilter, setStatusFilter] = React.useState<StatusFilter>("all")
  const visible = filterByStatus(records, statusFilter)

  return (
    <Card className="gap-0">
      <CardHeader className="border-b">
        <div className="grid gap-1">
          <CardTitle>Work queue</CardTitle>
          <CardDescription>{info.shortDescription}</CardDescription>
        </div>
        <Badge variant="secondary" className="font-normal">
          {records.length} records
        </Badge>
      </CardHeader>

      <CardContent className="border-b py-3">
        <Tabs
          value={statusFilter}
          onValueChange={(value) => setStatusFilter(value as StatusFilter)}
        >
          <TabsList aria-label="Filter by status" variant="line">
            {statusTabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label} ({countByStatus(records, tab.value)})
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardContent>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>{info.referenceLabel}</TableHead>
            <TableHead>Details</TableHead>
            <TableHead className="hidden md:table-cell">Operator</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Started</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {visible.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={6}
                className="h-24 text-center text-muted-foreground"
              >
                No operations in this state.
              </TableCell>
            </TableRow>
          ) : (
            visible.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-mono text-muted-foreground">
                  OP-{record.id}
                </TableCell>
                <TableCell className="font-mono font-medium">
                  {record.reference}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {formatDetails(record, info.detailKeys)}
                </TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {record.operator}
                </TableCell>
                <TableCell>
                  <OperationStatusBadge status={record.status} />
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {record.started}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </Card>
  )
}
