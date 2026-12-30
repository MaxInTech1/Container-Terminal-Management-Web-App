import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import type { YardBlock } from "@/lib/types"

/** Occupancy bars for the yard blocks. */
export function BlockOccupancyCard({ blocks }: { blocks: YardBlock[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Yard block occupancy</CardTitle>
        <CardDescription>Slot utilization by block</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {blocks.map((block) => (
          <div key={block.name} className="grid gap-1.5">
            <div className="flex items-center justify-between">
              <span className="font-medium">{block.name}</span>
              <span className="text-muted-foreground tabular-nums">
                {block.detail}
              </span>
            </div>
            <Progress value={block.percent} aria-label={block.name} />
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
