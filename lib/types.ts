import type { Operation } from "@/lib/operations"

/**
 * Plain data shapes used across the app, based on the class diagram.
 * All sample values live in lib/yard-data.ts; swap that file for API calls
 * when you connect a real terminal operating system (TOS).
 */

export type OperationStatus = "in-progress" | "queued" | "completed"

export type ShiftName = "Shift A" | "Shift B" | "Shift C"

/** One row in an operation queue and in the "In progress now" list. */
export type OperationRecord = {
  id: number
  date: string
  operation: Operation
  /** Container number, yard block, or previous operation ID. */
  reference: string
  /** Extra fields specific to the operation; keys come from lib/operation-catalog.ts. */
  details: Record<string, string>
  operator: string
  status: OperationStatus
  /** Start time, e.g. "08:12". */
  started: string
}

/** A work shift (diagram: clock in / clock out). */
export type Shift = {
  id: number
  date: string
  clockIn: string
  clockOut: string
}

/** A yard machine such as a reach stacker or RTG crane. */
export type Engine = {
  id: number
  plate: string
  type: string
  status: string
  block: string
  bay: string
  row: string
  tier: string
  shiftId: number
  userId: number
}

/** A staff account and the operations they are allowed to perform. */
export type YardUser = {
  id: number
  name: string
  permissions: Operation[]
}

/** One crew member shown in the shift roster. */
export type ShiftWorker = {
  id: string
  name: string
  role: string
  shift: ShiftName
  assignment: string
  status: "on-duty" | "on-break"
}

/** Yard block capacity shown on the overview. */
export type YardBlock = {
  name: string
  percent: number
  detail: string
}
