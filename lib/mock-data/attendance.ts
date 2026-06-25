import { format, subDays } from "date-fns";
import { AttendanceRecord } from "@/types";

const today = format(new Date(), "yyyy-MM-dd");
const yesterday = format(subDays(new Date(), 1), "yyyy-MM-dd");
const twoDaysAgo = format(subDays(new Date(), 2), "yyyy-MM-dd");

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  {
    id: "att-1",
    userId: "u2",
    date: today,
    loginTime: "07:03",
    logoutTime: null, // still on shift
    status: "present",
    shiftId: "shift-5",
  },
  {
    id: "att-2",
    userId: "u3",
    date: today,
    loginTime: "07:28", // shift starts at 07:00 → late
    logoutTime: null,
    status: "late",
    shiftId: "shift-5",
  },
  {
    id: "att-3",
    userId: "u4",
    date: today,
    loginTime: "15:01",
    logoutTime: null,
    status: "present",
    shiftId: "shift-6",
  },
  // Yesterday
  {
    id: "att-4",
    userId: "u2",
    date: yesterday,
    loginTime: "06:58",
    logoutTime: "15:05",
    status: "present",
    shiftId: "shift-3",
  },
  {
    id: "att-5",
    userId: "u3",
    date: yesterday,
    loginTime: null, // absent
    logoutTime: null,
    status: "absent",
    shiftId: "shift-3",
  },
  // Two days ago
  {
    id: "att-6",
    userId: "u2",
    date: twoDaysAgo,
    loginTime: "07:01",
    logoutTime: "15:00",
    status: "present",
    shiftId: "shift-1",
  },
];

// Index by userId for fast per-user lookups
export const ATTENDANCE_BY_USER = MOCK_ATTENDANCE.reduce<
  Record<string, AttendanceRecord[]>
>((acc, record) => {
  if (!acc[record.userId]) acc[record.userId] = [];
  acc[record.userId].push(record);
  return acc;
}, {});
