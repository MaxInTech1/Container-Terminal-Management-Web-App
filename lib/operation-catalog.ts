import {
  ArrowLeftRight,
  Broom,
  ClipboardCheck,
  CornerUpLeft,
  PackageMinus,
  PackagePlus,
  Scale,
  Truck,
  Undo2,
  Waves,
  type LucideIcon,
} from "lucide-react"

import { Operation } from "@/lib/operations"

/**
 * Everything the UI shows about each operation: title, icon, sidebar group,
 * description, and the fields used in the "New operation" form and queue table.
 *
 * To change a label, icon, or form field, edit this file.
 * To add a new operation, add it to the Operation enum first; TypeScript will
 * tell you here if a catalog entry is missing.
 */

export type OperationGroup =
  "Core operations" | "Visit & weight" | "Yard control"

export type OperationField = {
  /** Key used in an operation record's `details` object. */
  name: string
  /** Label shown above the form input. */
  label: string
  placeholder: string
}

export type OperationInfo = {
  /** Shown in the sidebar, page heading, and cards. */
  title: string
  /** Shown below the page heading. */
  description: string
  /** Short summary used in the sidebar/login panels. */
  shortDescription: string
  /** Sidebar section this link belongs to. */
  group: OperationGroup
  icon: LucideIcon
  /** Heading of the first table column (the record's `reference`). */
  referenceLabel: string
  /** Fields in the "New operation" form; first field becomes `reference`. */
  fields: OperationField[]
  /** Which `details` fields to show in the "Details" table column. */
  detailKeys: string[]
}

export const operationGroups: OperationGroup[] = [
  "Core operations",
  "Visit & weight",
  "Yard control",
]

// Fields shared by several operations.
const operator: OperationField = {
  name: "operator",
  label: "Operator",
  placeholder: "Name or user ID",
}
const container: OperationField = {
  name: "container",
  label: "Container number",
  placeholder: "MSCU 482910-3",
}
const plate: OperationField = {
  name: "plate",
  label: "Truck plate",
  placeholder: "TRK-204",
}
const slot: OperationField = {
  name: "slot",
  label: "Yard slot",
  placeholder: "B-03 / Row 4 / Tier 0",
}
const from: OperationField = {
  name: "from",
  label: "From location",
  placeholder: "A-04 / Row 2 / Tier 1",
}
const reason: OperationField = {
  name: "reason",
  label: "Reason",
  placeholder: "Yard congestion",
}

export const operationCatalog: Record<Operation, OperationInfo> = {
  [Operation.MOVE]: {
    title: "Move container",
    description: "Transfer containers between yard blocks, rows, and tiers.",
    shortDescription: "Internal yard transfers",
    group: "Core operations",
    icon: ArrowLeftRight,
    referenceLabel: "Container",
    fields: [
      container,
      from,
      {
        name: "to",
        label: "To location",
        placeholder: "C-02 / Row 1 / Tier 0",
      },
      operator,
    ],
    detailKeys: ["from", "to"],
  },
  [Operation.LIFT_ON]: {
    title: "Lift on",
    description: "Track trucks receiving a container lift-on in the yard.",
    shortDescription: "Loading onto trucks",
    group: "Core operations",
    icon: PackagePlus,
    referenceLabel: "Container",
    fields: [
      container,
      plate,
      { name: "lane", label: "Gate / lane", placeholder: "Gate 2 · Lane 3" },
      { name: "slot", label: "Yard slot", placeholder: "B-03 / Row 4" },
      operator,
    ],
    detailKeys: ["plate", "lane", "slot"],
  },
  [Operation.LIFT_OFF_FULL]: {
    title: "Lift off (full)",
    description:
      "Discharge loaded containers from incoming trucks into the yard.",
    shortDescription: "Full container lift-off",
    group: "Core operations",
    icon: PackageMinus,
    referenceLabel: "Container",
    fields: [container, plate, slot, operator],
    detailKeys: ["plate", "slot"],
  },
  [Operation.LIFT_OFF_EMPTY]: {
    title: "Lift off (empty)",
    description: "Return empty containers from trucks to the empty stack.",
    shortDescription: "Empty container lift-off",
    group: "Core operations",
    icon: PackageMinus,
    referenceLabel: "Container",
    fields: [
      container,
      plate,
      {
        name: "slot",
        label: "Empty stack slot",
        placeholder: "D-01 / Row 2 / Tier 0",
      },
      operator,
    ],
    detailKeys: ["plate", "slot"],
  },
  [Operation.HOUSEKEEPING]: {
    title: "Housekeeping visit",
    description: "Schedule and log yard tidying, reshuffles, and slot checks.",
    shortDescription: "Yard reshuffles & checks",
    group: "Core operations",
    icon: Broom,
    referenceLabel: "Yard block",
    fields: [
      { name: "block", label: "Yard block", placeholder: "Block B-03" },
      { name: "reason", label: "Reason", placeholder: "Gap consolidation" },
      { name: "priority", label: "Priority", placeholder: "Normal / High" },
      operator,
    ],
    detailKeys: ["reason", "priority"],
  },
  [Operation.MOVE_TO_VISIT]: {
    title: "Move to visit",
    description: "Move a container to the inspection/visit area.",
    shortDescription: "Transfer to visit area",
    group: "Visit & weight",
    icon: Truck,
    referenceLabel: "Container",
    fields: [
      container,
      from,
      {
        name: "visitArea",
        label: "Visit area",
        placeholder: "Inspection bay 2",
      },
      operator,
    ],
    detailKeys: ["from", "visitArea"],
  },
  [Operation.VISIT]: {
    title: "Visit",
    description: "Log an inspection or customer visit at the visit area.",
    shortDescription: "Inspection visit",
    group: "Visit & weight",
    icon: ClipboardCheck,
    referenceLabel: "Container",
    fields: [
      container,
      {
        name: "visitArea",
        label: "Visit area",
        placeholder: "Inspection bay 2",
      },
      { name: "notes", label: "Notes", placeholder: "Seal check" },
      operator,
    ],
    detailKeys: ["visitArea", "notes"],
  },
  [Operation.BACK_FROM_VISIT]: {
    title: "Back from visit",
    description: "Return a container from the visit area to its yard slot.",
    shortDescription: "Return from inspection",
    group: "Visit & weight",
    icon: CornerUpLeft,
    referenceLabel: "Container",
    fields: [
      container,
      {
        name: "slot",
        label: "Return yard slot",
        placeholder: "B-01 / Row 1 / Tier 0",
      },
      operator,
    ],
    detailKeys: ["slot"],
  },
  [Operation.MOVE_TO_WEIGHT]: {
    title: "Move to weight",
    description: "Move a container to the weighbridge.",
    shortDescription: "Transfer to weighbridge",
    group: "Visit & weight",
    icon: Scale,
    referenceLabel: "Container",
    fields: [
      container,
      { name: "bridge", label: "Weighbridge", placeholder: "Bridge 1" },
      operator,
    ],
    detailKeys: ["bridge"],
  },
  [Operation.BACK_FROM_WEIGHT]: {
    title: "Back from weight",
    description: "Return a container from the weighbridge to the yard.",
    shortDescription: "Return from weighbridge",
    group: "Visit & weight",
    icon: CornerUpLeft,
    referenceLabel: "Container",
    fields: [container, slot, operator],
    detailKeys: ["slot"],
  },
  [Operation.MOVE_FLOATING]: {
    title: "Move floating",
    description:
      "Relocate a container without a confirmed yard slot assignment.",
    shortDescription: "Unassigned yard move",
    group: "Yard control",
    icon: Waves,
    referenceLabel: "Container",
    fields: [
      container,
      reason,
      { name: "area", label: "Floating area", placeholder: "Temporary lane 3" },
      operator,
    ],
    detailKeys: ["reason", "area"],
  },
  [Operation.CANCLE_PREVIOUS]: {
    title: "Cancle previous",
    description:
      "Cancel a previously queued operation (enum spelling preserved).",
    shortDescription: "Void queued operation",
    group: "Yard control",
    icon: Undo2,
    referenceLabel: "Operation ID",
    fields: [
      {
        name: "previousId",
        label: "Previous operation ID",
        placeholder: "OP-1046",
      },
      reason,
      operator,
    ],
    detailKeys: ["reason"],
  },
}

/** Returns the display info for one operation. */
export function getOperationInfo(operation: Operation): OperationInfo {
  return operationCatalog[operation]
}
