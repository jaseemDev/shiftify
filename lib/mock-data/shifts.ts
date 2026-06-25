import { Shift } from "@/types";
import { addDays, format, startOfWeek } from "date-fns";

// generate shift ids
const sid = (n: number) => `shift-${n}`;

const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 }); //monday

function makeShifts(dayOffset: number, index: number): Shift[] {
  const date = format(addDays(weekStart, dayOffset), "yyyy-MM-dd");

  return [
    {
      id: sid(index),
      date,
      type: "morning",
      startTime: "7:00",
      endTime: "15:00",
      status: dayOffset < 0 ? "completed" : "scheduled",
      capacity: 3,
      assignedUserId: dayOffset === 0 ? ["u2", "u3"] : [],
    },
    {
      id: sid(index + 1),
      date,
      type: "evening",
      startTime: "15:00",
      endTime: "23:00",
      status: dayOffset < 0 ? "completed" : "scheduled",
      capacity: 3,
      assignedUserId: dayOffset === 0 ? ["u4"] : [],
    },
  ];
}

export const MOCK_SHIFTS: Shift[] = [
  ...makeShifts(-2, 1),
  ...makeShifts(-1, 3),
  ...makeShifts(0, 5),
  ...makeShifts(1, 7),
  ...makeShifts(2, 9),
  ...makeShifts(3, 11),
  ...makeShifts(4, 13),
];

export const SHIFTS_BY_ID = Object.fromEntries(
  MOCK_SHIFTS.map((s) => [s.id, s]),
) as Record<string, Shift>;
