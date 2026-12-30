import type { OperationRecord } from "@/lib/types"

/** Two-letter avatar initials from a name, e.g. "M. Alvarez" -> "MA". */
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

/** Joins selected detail fields into one table/list line, e.g. "TRK-204 · Gate 2". */
export function formatDetails(record: OperationRecord, keys: string[]): string {
  return keys
    .map((key) => record.details[key])
    .filter(Boolean)
    .join(" · ")
}
