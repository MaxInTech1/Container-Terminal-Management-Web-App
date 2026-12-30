/**
 * The 12 yard operation types from the class diagram.
 * These names are used everywhere: sidebar links, URLs, sample data, and permissions.
 * Spellings (MOVE_FLOATING, CANCLE_PREVIOUS) are kept exactly as given.
 */
export enum Operation {
  MOVE = "MOVE",
  HOUSEKEEPING = "HOUSEKEEPING",
  LIFT_ON = "LIFT_ON",
  LIFT_OFF_FULL = "LIFT_OFF_FULL",
  LIFT_OFF_EMPTY = "LIFT_OFF_EMPTY",
  MOVE_TO_VISIT = "MOVE_TO_VISIT",
  VISIT = "VISIT",
  BACK_FROM_VISIT = "BACK_FROM_VISIT",
  MOVE_TO_WEIGHT = "MOVE_TO_WEIGHT",
  BACK_FROM_WEIGHT = "BACK_FROM_WEIGHT",
  MOVE_FLOATING = "MOVE_FLOATING",
  CANCLE_PREVIOUS = "CANCLE_PREVIOUS",
}

/** All enum values, in the order listed above. */
export const allOperations: Operation[] = Object.values(Operation)

/** Lowercase URL for an operation, e.g. Operation.LIFT_ON -> "/operations/lift_on". */
export function operationHref(operation: Operation): string {
  return `/operations/${operation.toLowerCase()}`
}

/** Turns a URL slug back into an Operation, or undefined if it is unknown. */
export function fromOperationSlug(slug: string): Operation | undefined {
  return allOperations.find(
    (operation) => operation.toLowerCase() === slug.toLowerCase()
  )
}
