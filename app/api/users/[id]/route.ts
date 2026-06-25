//GET /api/users/:id

import { USERS_BY_ID } from "@/lib/mock-data/users";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } },
) {
  const user = USERS_BY_ID[params.id];

  if (!user) {
    return NextResponse.json(
      {
        data: null,
        error: "NOT_FOUND",
        message: "User not found",
      },
      { status: 404 },
    );
  }

  return NextResponse.json(
    { data: user, error: null, message: "" },
    { status: 200 },
  );
}
