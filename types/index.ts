// ---------------Roles ---------------------------------------------------------------
export type Role = "admin" | "user";

// ---------------Users ---------------------------------------------------------------

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  avatarUrl?: string;
  isActive: boolean;
}

// ---------------Shifts ------------------------------------------------------------

export type ShiftTypes = "morning" | "evening";

export type ShiftStatus = "scheduled" | "ongoing" | "completed" | "cancelled";

export interface Shift {
  id: string;
  date: string;
  type: ShiftTypes;
  startTime: string;
  endTime: string;
  status: ShiftStatus;
  capacity: number;
  assignedUserId: string[];
}

export type SwapStatus = "pending" | "approved" | "rejected";

export interface ShiftSwapRequest {
  id: string;
  requesterId: string;
  targetUserId: string;
  shiftId: string;
  status: SwapStatus;
  createdAt: string;
}

// -------------Attendance --------------------------------------------------------

export type AttendanceStatus = "present" | "absent" | "late" | "half-day";

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  loginTime: string | null;
  logoutTime: string | null;
  status: AttendanceStatus;
  shiftId: string;
}

// -------------Auth Session ------------------------------------------------------

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: string;
}
