import { MOCK_SHIFTS } from "@/lib/mock-data/shifts";
import { Shift } from "@/types";
import { error } from "console";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  let shifts = [...MOCK_SHIFTS];

  const date = searchParams.get("date");
  const type = searchParams.get("type");
  const userId = searchParams.get("userId");
  const weekOf = searchParams.get("weekOf");

  if (date) {
    shifts = shifts.filter((s) => s.date === date);
  }

  if (type) {
    shifts = shifts.filter((s) => s.type === type);
  }

  if (userId) {
    shifts = shifts.filter((s) => s.assignedUserId.includes(userId));
  }

  if (weekOf) {
    const from = new Date(weekOf);
    const to = new Date(weekOf);
    to.setDate(to.getDate() + 6);
    shifts = shifts.filter((s) => {
      const d = new Date(s.date);
      return d >= from && d <= to;
    });
  }

  if (shifts.length === 0) {
    return NextResponse.json(
      { data: [], error: "NOT_FOUND", message: "No shifts found" },
      { status: 404 },
    );
  }

  return NextResponse.json({
    data: shifts,
    total: shifts.length,
    error: null,
    message: "",
  });
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<Shift>;

  if (!body.date || !body.type) {
    return NextResponse.json(
      {
        data: null,
        error: "INVALID_REQUEST",
        message: "Date and shift type are required",
      },
      { status: 400 },
    );
  }

  const newShift: Shift = {
    id: `shift-${Date.now()}`,
    type: body.type,
    date: body.date,
    startTime: body.type === "morning" ? "07.30" : "14:30",
    endTime: body.type === "morning" ? "14:30" : "20:00",
    capacity: body.capacity ?? 3,
    status: "scheduled",
    assignedUserId: [],
  };

  return NextResponse.json(
    {
      data: newShift,
      error: null,
      message: "New shift added",
    },
    { status: 201 },
  );
}
