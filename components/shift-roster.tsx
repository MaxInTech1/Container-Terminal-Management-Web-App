"use client"

import * as React from "react"

import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { getInitials } from "@/lib/format"
import type { ShiftName, ShiftWorker } from "@/lib/types"

type ShiftFilter = "all" | ShiftName

const shiftTabs: { value: ShiftFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "Shift A", label: "Shift A" },
  { value: "Shift B", label: "Shift B" },
  { value: "Shift C", label: "Shift C" },
]

/** Crew roster with tabs to filter by shift. */
export function ShiftRoster({ workers }: { workers: ShiftWorker[] }) {
  const [shift, setShift] = React.useState<ShiftFilter>("all")

  const visible = workers.filter(
    (worker) => shift === "all" || worker.shift === shift
  )
  const onDuty = visible.filter((worker) => worker.status === "on-duty").length

  return (
    <Card className="gap-0">
      <CardHeader className="border-b">
        <div className="grid gap-1">
          <CardTitle>Who&apos;s working the shift</CardTitle>
          <CardDescription>Crew assignments across the yard</CardDescription>
        </div>
        <CardAction>
          <Badge variant="secondary" className="font-normal">
            {onDuty} on duty
          </Badge>
        </CardAction>
      </CardHeader>

      <CardContent className="py-3">
        <Tabs
          value={shift}
          onValueChange={(value) => setShift(value as ShiftFilter)}
        >
          <TabsList aria-label="Filter by shift" variant="line">
            {shiftTabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </CardContent>

      <div className="divide-y border-t">
        {visible.map((worker) => (
          <div
            key={worker.id}
            className="flex flex-wrap items-center gap-3 px-(--card-spacing) py-2.5"
          >
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[0.625rem] font-semibold text-muted-foreground">
              {getInitials(worker.name)}
            </div>
            <div className="grid min-w-0 flex-1 gap-0.5 leading-tight">
              <div className="flex items-center gap-2">
                <span className="font-medium">{worker.name}</span>
                <span className="text-muted-foreground">· {worker.role}</span>
              </div>
              <span className="truncate text-muted-foreground">
                {worker.assignment}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <Badge variant="outline" className="font-normal">
                {worker.shift}
              </Badge>
              <span
                className={`size-1.5 rounded-full ${
                  worker.status === "on-duty"
                    ? "bg-emerald-500"
                    : "bg-amber-500"
                }`}
                title={worker.status === "on-duty" ? "On duty" : "On break"}
              />
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
