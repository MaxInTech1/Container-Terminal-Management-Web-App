"use client"

import * as React from "react"
import { Plus, X } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { OperationNewForm } from "@/components/operation-new-form"
import { OperationQueueTable } from "@/components/operation-queue-table"
import { getOperationInfo } from "@/lib/operation-catalog"
import { Operation } from "@/lib/operations"
import type { OperationRecord } from "@/lib/types"

/**
 * Page body for /operations/<slug>. Records are held in local state only;
 * reloading the page restores the sample data from lib/yard-data.ts.
 */
export function OperationScreen({
  operation,
  initialOperations,
}: {
  operation: Operation
  initialOperations: OperationRecord[]
}) {
  const info = getOperationInfo(operation)
  const [records, setRecords] = React.useState(initialOperations)
  const [showForm, setShowForm] = React.useState(false)

  return (
    <div className="grid gap-4 md:gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-muted text-muted-foreground">
            <info.icon className="size-4" />
          </div>
          <div className="grid gap-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-semibold tracking-tight">
                {info.title}
              </h1>
              <Badge variant="outline" className="font-mono font-normal">
                {operation}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">{info.description}</p>
          </div>
        </div>
        <Button onClick={() => setShowForm((open) => !open)}>
          {showForm ? <X /> : <Plus />}
          {showForm ? "Close form" : `New ${info.title.toLowerCase()}`}
        </Button>
      </div>

      {showForm && (
        <OperationNewForm
          operation={operation}
          onAdd={(record) => {
            setRecords((current) => [record, ...current])
            setShowForm(false)
          }}
        />
      )}

      <OperationQueueTable operation={operation} records={records} />
    </div>
  )
}
