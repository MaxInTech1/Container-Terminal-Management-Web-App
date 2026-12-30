import { Badge } from "@/components/ui/badge"
import {
  Card,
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
import type { OperationRecord } from "@/lib/types"
import { getActiveLiftOnTrucks } from "@/lib/yard-queries"

/** Table of trucks currently being loaded (in-progress LIFT_ON records). */
export function LiftOnTrucksCard({ records }: { records: OperationRecord[] }) {
  const trucks = getActiveLiftOnTrucks(records)

  return (
    <Card className="gap-0">
      <CardHeader className="border-b">
        <div className="grid gap-1">
          <CardTitle>Trucks currently doing lift-on</CardTitle>
          <CardDescription>
            Active LIFT_ON truck assignments at the gates
          </CardDescription>
        </div>
        <Badge variant="secondary" className="font-normal">
          {trucks.length} trucks
        </Badge>
      </CardHeader>
      <div className="border-t">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Truck</TableHead>
              <TableHead>Container</TableHead>
              <TableHead className="hidden sm:table-cell">
                Gate / lane
              </TableHead>
              <TableHead className="hidden md:table-cell">Yard slot</TableHead>
              <TableHead className="hidden lg:table-cell">Operator</TableHead>
              <TableHead>Started</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {trucks.map((record) => (
              <TableRow key={record.id}>
                <TableCell className="font-mono font-medium">
                  {record.details.plate}
                </TableCell>
                <TableCell className="font-mono">{record.reference}</TableCell>
                <TableCell className="hidden text-muted-foreground sm:table-cell">
                  {record.details.lane}
                </TableCell>
                <TableCell className="hidden text-muted-foreground md:table-cell">
                  {record.details.slot}
                </TableCell>
                <TableCell className="hidden text-muted-foreground lg:table-cell">
                  {record.operator}
                </TableCell>
                <TableCell className="text-muted-foreground tabular-nums">
                  {record.started}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  )
}
