import { Users } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { BlockOccupancyCard } from "@/components/overview/block-occupancy-card"
import { InProgressCard } from "@/components/overview/in-progress-card"
import { LiftOnTrucksCard } from "@/components/overview/lift-on-trucks-card"
import { OperationEnumCard } from "@/components/overview/operation-enum-card"
import { OperationSummaryCards } from "@/components/overview/operation-summary-cards"
import { ShiftRoster } from "@/components/shift-roster"
import { sampleOperations, shiftRoster, yardBlocks } from "@/lib/yard-data"

/** Default screen: shift crew, trucks on lift-on, and active yard operations. */
export default function YardOverviewPage() {
  return (
    <div className="grid gap-4 md:gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="grid gap-1">
          <h1 className="text-xl font-semibold tracking-tight">
            Yard operations
          </h1>
          <p className="text-xs text-muted-foreground">
            Shifts, trucks on lift-on, and active moves across the yard.
          </p>
        </div>
        <Badge variant="outline" className="gap-1.5 font-normal">
          <Users className="size-3" />
          Shift A · 06:00–14:00
          <span className="text-muted-foreground">· Sample data</span>
        </Badge>
      </div>

      <OperationSummaryCards records={sampleOperations} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="grid gap-4 lg:col-span-2">
          <LiftOnTrucksCard records={sampleOperations} />
          <ShiftRoster workers={shiftRoster} />
        </div>
        <div className="grid gap-4">
          <InProgressCard records={sampleOperations} />
          <BlockOccupancyCard blocks={yardBlocks} />
        </div>
      </div>

      <OperationEnumCard records={sampleOperations} />
    </div>
  )
}
