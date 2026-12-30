import { allOperations, Operation } from "@/lib/operations"
import type {
  Engine,
  OperationRecord,
  Shift,
  ShiftWorker,
  YardBlock,
  YardUser,
} from "@/lib/types"

/**
 * Sample data only — no logic or computed fields.
 * Edit these plain lists by hand, or replace them with calls to your TOS/backend.
 */

export const sampleDate = "2026-12-29"

export const shifts: Shift[] = [
  { id: 1, date: sampleDate, clockIn: "06:00", clockOut: "14:00" },
  { id: 2, date: sampleDate, clockIn: "14:00", clockOut: "22:00" },
  { id: 3, date: sampleDate, clockIn: "22:00", clockOut: "06:00" },
]

export const engines: Engine[] = [
  {
    id: 12,
    plate: "RS-204",
    type: "Reach stacker",
    status: "active",
    block: "B-03",
    bay: "4",
    row: "2",
    tier: "0",
    shiftId: 1,
    userId: 4,
  },
  {
    id: 18,
    plate: "RTG-07",
    type: "RTG crane",
    status: "active",
    block: "A-04",
    bay: "2",
    row: "1",
    tier: "1",
    shiftId: 1,
    userId: 5,
  },
]

export const yardUsers: YardUser[] = [
  { id: 1, name: "M. Alvarez", permissions: [...allOperations] },
  {
    id: 2,
    name: "S. Chen",
    permissions: [Operation.LIFT_ON, Operation.LIFT_OFF_FULL, Operation.MOVE],
  },
  {
    id: 3,
    name: "R. Patel",
    permissions: [
      Operation.HOUSEKEEPING,
      Operation.VISIT,
      Operation.MOVE_TO_VISIT,
    ],
  },
]

export const sampleOperations: OperationRecord[] = [
  // LIFT_ON — trucks currently being loaded at the gates
  {
    id: 1041,
    date: sampleDate,
    operation: Operation.LIFT_ON,
    reference: "CMAU 731482-0",
    details: {
      plate: "TRK-204",
      lane: "Gate 2 · Lane 3",
      slot: "B-03 / Row 4",
    },
    operator: "M. Alvarez",
    status: "in-progress",
    started: "08:12",
  },
  {
    id: 1042,
    date: sampleDate,
    operation: Operation.LIFT_ON,
    reference: "MSCU 482910-3",
    details: {
      plate: "TRK-118",
      lane: "Gate 1 · Lane 1",
      slot: "A-04 / Row 2",
    },
    operator: "S. Chen",
    status: "in-progress",
    started: "08:15",
  },
  {
    id: 1043,
    date: sampleDate,
    operation: Operation.LIFT_ON,
    reference: "OOLU 918203-5",
    details: {
      plate: "TRK-087",
      lane: "Gate 2 · Lane 4",
      slot: "B-01 / Row 1",
    },
    operator: "R. Patel",
    status: "in-progress",
    started: "08:19",
  },
  {
    id: 1044,
    date: sampleDate,
    operation: Operation.LIFT_ON,
    reference: "TGHU 295614-8",
    details: {
      plate: "TRK-312",
      lane: "Gate 1 · Lane 2",
      slot: "C-02 / Row 3",
    },
    operator: "D. Novak",
    status: "in-progress",
    started: "08:21",
  },
  {
    id: 1045,
    date: sampleDate,
    operation: Operation.LIFT_ON,
    reference: "EMCU 604128-1",
    details: {
      plate: "TRK-056",
      lane: "Gate 3 · Lane 1",
      slot: "A-02 / Row 5",
    },
    operator: "M. Alvarez",
    status: "in-progress",
    started: "08:24",
  },
  {
    id: 1046,
    date: sampleDate,
    operation: Operation.LIFT_ON,
    reference: "HLCU 183904-7",
    details: {
      plate: "TRK-241",
      lane: "Gate 2 · Lane 2",
      slot: "B-04 / Row 2",
    },
    operator: "S. Chen",
    status: "queued",
    started: "08:26",
  },

  // MOVE
  {
    id: 1038,
    date: sampleDate,
    operation: Operation.MOVE,
    reference: "MSKU 774201-2",
    details: { from: "B-02 / Row 3 / Tier 1", to: "C-04 / Row 1 / Tier 0" },
    operator: "J. Okafor",
    status: "in-progress",
    started: "08:05",
  },
  {
    id: 1039,
    date: sampleDate,
    operation: Operation.MOVE,
    reference: "CMAU 448219-6",
    details: { from: "A-01 / Row 2 / Tier 2", to: "A-05 / Row 1 / Tier 0" },
    operator: "L. Fischer",
    status: "in-progress",
    started: "08:11",
  },
  {
    id: 1040,
    date: sampleDate,
    operation: Operation.MOVE,
    reference: "TGHU 812443-1",
    details: { from: "C-03 / Row 4 / Tier 1", to: "B-01 / Row 2 / Tier 0" },
    operator: "J. Okafor",
    status: "queued",
    started: "08:18",
  },
  {
    id: 1035,
    date: sampleDate,
    operation: Operation.MOVE,
    reference: "OOLU 340918-4",
    details: { from: "A-03 / Row 1 / Tier 0", to: "B-04 / Row 3 / Tier 1" },
    operator: "L. Fischer",
    status: "completed",
    started: "07:42",
  },

  // LIFT_OFF_FULL
  {
    id: 1048,
    date: sampleDate,
    operation: Operation.LIFT_OFF_FULL,
    reference: "HLCU 660182-9",
    details: { plate: "TRK-093", slot: "A-03 / Row 2 / Tier 0" },
    operator: "S. Chen",
    status: "in-progress",
    started: "08:22",
  },
  {
    id: 1049,
    date: sampleDate,
    operation: Operation.LIFT_OFF_FULL,
    reference: "ONEU 784310-5",
    details: { plate: "TRK-227", slot: "B-02 / Row 5 / Tier 0" },
    operator: "D. Novak",
    status: "in-progress",
    started: "08:25",
  },
  {
    id: 1050,
    date: sampleDate,
    operation: Operation.LIFT_OFF_FULL,
    reference: "MSCU 209841-7",
    details: { plate: "TRK-145", slot: "C-04 / Row 1 / Tier 0" },
    operator: "M. Alvarez",
    status: "queued",
    started: "08:29",
  },

  // LIFT_OFF_EMPTY
  {
    id: 1052,
    date: sampleDate,
    operation: Operation.LIFT_OFF_EMPTY,
    reference: "EMCU 119075-3",
    details: { plate: "TRK-169", slot: "D-01 / Row 2 / Tier 0" },
    operator: "R. Patel",
    status: "in-progress",
    started: "08:27",
  },

  // HOUSEKEEPING
  {
    id: 1037,
    date: sampleDate,
    operation: Operation.HOUSEKEEPING,
    reference: "Block B-03",
    details: { reason: "Gap consolidation", priority: "High" },
    operator: "Yard Crew 2",
    status: "in-progress",
    started: "08:00",
  },
  {
    id: 1051,
    date: sampleDate,
    operation: Operation.HOUSEKEEPING,
    reference: "Block C-01",
    details: { reason: "Slot alignment check", priority: "Normal" },
    operator: "Yard Crew 3",
    status: "queued",
    started: "08:30",
  },

  // MOVE_TO_VISIT / VISIT / BACK_FROM_VISIT
  {
    id: 1053,
    date: sampleDate,
    operation: Operation.MOVE_TO_VISIT,
    reference: "OOLU 918203-5",
    details: { from: "B-01 / Row 1", visitArea: "Inspection bay 2" },
    operator: "J. Okafor",
    status: "queued",
    started: "08:31",
  },
  {
    id: 1054,
    date: sampleDate,
    operation: Operation.VISIT,
    reference: "CMAU 731482-0",
    details: { visitArea: "Inspection bay 1", notes: "Seal check" },
    operator: "R. Patel",
    status: "in-progress",
    started: "08:14",
  },
  {
    id: 1055,
    date: sampleDate,
    operation: Operation.BACK_FROM_VISIT,
    reference: "HLCU 660182-9",
    details: { slot: "A-03 / Row 2 / Tier 0" },
    operator: "L. Fischer",
    status: "completed",
    started: "07:50",
  },

  // MOVE_TO_WEIGHT / BACK_FROM_WEIGHT
  {
    id: 1056,
    date: sampleDate,
    operation: Operation.MOVE_TO_WEIGHT,
    reference: "HLCU 183904-7",
    details: { bridge: "Bridge 1" },
    operator: "D. Novak",
    status: "in-progress",
    started: "08:20",
  },
  {
    id: 1057,
    date: sampleDate,
    operation: Operation.BACK_FROM_WEIGHT,
    reference: "ONEU 784310-5",
    details: { slot: "B-02 / Row 5 / Tier 0" },
    operator: "M. Alvarez",
    status: "completed",
    started: "07:58",
  },

  // MOVE_FLOATING / CANCLE_PREVIOUS
  {
    id: 1058,
    date: sampleDate,
    operation: Operation.MOVE_FLOATING,
    reference: "MSKU 774201-2",
    details: { reason: "Yard congestion", area: "Temporary lane 3" },
    operator: "J. Okafor",
    status: "queued",
    started: "08:32",
  },
  {
    id: 1059,
    date: sampleDate,
    operation: Operation.CANCLE_PREVIOUS,
    reference: "OP-1046",
    details: { reason: "Truck no-show" },
    operator: "S. Chen",
    status: "completed",
    started: "08:28",
  },
]

export const shiftRoster: ShiftWorker[] = [
  {
    id: "W-01",
    name: "M. Alvarez",
    role: "Reach stacker operator",
    shift: "Shift A",
    assignment: "LIFT_ON · Gate 1–3",
    status: "on-duty",
  },
  {
    id: "W-02",
    name: "S. Chen",
    role: "RTG crane operator",
    shift: "Shift A",
    assignment: "LIFT_ON · Block B",
    status: "on-duty",
  },
  {
    id: "W-03",
    name: "R. Patel",
    role: "Yard supervisor",
    shift: "Shift A",
    assignment: "Gate 2 · Lane 3–4",
    status: "on-duty",
  },
  {
    id: "W-04",
    name: "D. Novak",
    role: "Truck driver",
    shift: "Shift A",
    assignment: "LIFT_OFF_FULL · Block A",
    status: "on-duty",
  },
  {
    id: "W-05",
    name: "J. Okafor",
    role: "Shuttle carrier operator",
    shift: "Shift A",
    assignment: "MOVE · A ↔ C",
    status: "on-duty",
  },
  {
    id: "W-06",
    name: "L. Fischer",
    role: "Reach stacker operator",
    shift: "Shift A",
    assignment: "MOVE · Block A",
    status: "on-break",
  },
  {
    id: "W-07",
    name: "Yard Crew 2",
    role: "Housekeeping crew",
    shift: "Shift A",
    assignment: "HOUSEKEEPING · Block B-03",
    status: "on-duty",
  },
  {
    id: "W-08",
    name: "A. Haddad",
    role: "RTG crane operator",
    shift: "Shift B",
    assignment: "LIFT_OFF_FULL · Block C",
    status: "on-duty",
  },
  {
    id: "W-09",
    name: "K. Mori",
    role: "Yard supervisor",
    shift: "Shift B",
    assignment: "Yard control",
    status: "on-duty",
  },
  {
    id: "W-10",
    name: "T. Silva",
    role: "Truck driver",
    shift: "Shift C",
    assignment: "MOVE · Block B",
    status: "on-duty",
  },
]

export const yardBlocks: YardBlock[] = [
  { name: "Block A", percent: 78, detail: "156 / 200 slots" },
  { name: "Block B", percent: 64, detail: "128 / 200 slots" },
  { name: "Block C", percent: 42, detail: "84 / 200 slots" },
  { name: "Block D", percent: 85, detail: "170 / 200 slots" },
]
