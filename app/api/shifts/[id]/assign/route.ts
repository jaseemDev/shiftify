import { SHIFTS_BY_ID } from "@/lib/mock-data/shifts";
import { USERS_BY_ID } from "@/lib/mock-data/users";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } },
) {
  const shift = SHIFTS_BY_ID[params.id];
  if (!shift) {
    return NextResponse.json(
      { data: null, error: "NOT_FOUND", message: "Shift not found" },
      { status: 404 },
    );
  }

  const { userId } = (await req.json()) as { userId: string };
  if (!USERS_BY_ID[userId]) {
    return NextResponse.json(
      { data: null, message: "User not found", error: "NOT_FOUND" },
      { status: 404 },
    );
  }

  if (shift.assignedUserId.includes(userId)) {
    return NextResponse.json({
      data: null,
      error: "CONFLICT",
      message: "User already assigned to this shift",
    });
  }

  if (shift.assignedUserId.length > shift.capacity) {
    return NextResponse.json({
      data: null,
      error: "CONFLICT",
      message: "Maximum capacity reached for this shift",
    });
  }

  shift.assignedUserId.push(userId);

  return NextResponse.json({
    data: shift,
    error: null,
    message: "User assigned successfully",
  });
}
