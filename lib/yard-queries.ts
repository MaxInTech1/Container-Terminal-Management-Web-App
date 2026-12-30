import { Operation } from "@/lib/operations"
import type { OperationRecord, OperationStatus } from "@/lib/types"

/**
 * Small, reusable filters over a list of operation records.
 * Keeping them here means the sidebar and overview always count the same way.
 */

/** Records for one operation type that are not completed. */
export function countActive(
  records: OperationRecord[],
  operation: Operation
): number {
  return records.filter(
    (record) => record.operation === operation && record.status !== "completed"
  ).length
}

/** Records with a given status, or all records when status is "all". */
export function filterByStatus(
  records: OperationRecord[],
  status: "all" | OperationStatus
): OperationRecord[] {
  return status === "all"
    ? records
    : records.filter((record) => record.status === status)
}

/** How many records have a given status. */
export function countByStatus(
  records: OperationRecord[],
  status: "all" | OperationStatus
): number {
  return filterByStatus(records, status).length
}

/** Trucks currently loading (in-progress LIFT_ON records). */
export function getActiveLiftOnTrucks(
  records: OperationRecord[]
): OperationRecord[] {
  return records.filter(
    (record) =>
      record.operation === Operation.LIFT_ON && record.status === "in-progress"
  )
}
