"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getOperationInfo } from "@/lib/operation-catalog"
import { Operation } from "@/lib/operations"
import type { OperationRecord } from "@/lib/types"

/**
 * Form for adding a new record to an operation's local queue.
 * The fields come from lib/operation-catalog.ts for the selected operation.
 */
export function OperationNewForm({
  operation,
  onAdd,
}: {
  operation: Operation
  onAdd: (record: OperationRecord) => void
}) {
  const info = getOperationInfo(operation)
  const [values, setValues] = React.useState<Record<string, string>>({})
  const nextId = React.useRef(2000)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()

    // First form field is the record's main reference (container, block, etc.).
    const [referenceField, ...rest] = info.fields
    nextId.current += 1

    const record: OperationRecord = {
      id: nextId.current,
      date: new Date().toISOString().slice(0, 10),
      operation,
      reference: values[referenceField.name]?.trim() || "—",
      details: Object.fromEntries(
        rest
          .filter((field) => field.name !== "operator")
          .map((field) => [field.name, values[field.name]?.trim() || "—"])
      ),
      operator: values.operator?.trim() || "Unassigned",
      status: "queued",
      started: "Just now",
    }

    onAdd(record)
    setValues({})
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Queue {info.title.toLowerCase()}</CardTitle>
        <CardDescription>
          Added to the local work queue as a placeholder for your TOS API.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
          {info.fields.map((field) => (
            <label key={field.name} className="grid gap-1.5">
              <span className="font-medium">{field.label}</span>
              <Input
                value={values[field.name] ?? ""}
                onChange={(event) =>
                  setValues((current) => ({
                    ...current,
                    [field.name]: event.target.value,
                  }))
                }
                placeholder={field.placeholder}
                required={field.name !== "operator"}
              />
            </label>
          ))}
          <div className="flex items-center gap-2 sm:col-span-2">
            <Button type="submit">Queue operation</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
