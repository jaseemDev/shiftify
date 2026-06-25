import {
  ATTENDANCE_BY_USER,
  MOCK_ATTENDANCE,
} from "@/lib/mock-data/attendance";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const userId = searchParams.get("userId");
  const date = searchParams.get("date");

  let records = [...MOCK_ATTENDANCE];

  if (userId) {
    records = ATTENDANCE_BY_USER[userId] ?? [];
  }

  if (date) {
    records = records.filter((r) => r.date === date);
  }

  return NextResponse.json({
    data: records,
    error: null,
    message: "",
  });
}
