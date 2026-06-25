import { NextRequest, NextResponse } from "next/server";
import { MOCK_USERS } from "@/lib/mock-data/users";
import { User } from "@/types";

// GET /api/users?role=admin&isActive=true
export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;

  let users = [...MOCK_USERS];

  // Filtering — mirrors what the Kotlin API will support
  const role = searchParams.get("role");
  const isActive = searchParams.get("isActive");

  if (role) {
    users = users.filter((u) => u.role === role);
  }
  if (isActive !== null) {
    users = users.filter((u) => u.isActive === (isActive === "true"));
  }

  return NextResponse.json({ data: users, total: users.length });
}

// POST /api/users
export async function POST(req: NextRequest) {
  const body = (await req.json()) as Partial<User>;

  // Validate required fields
  if (!body.name || !body.email || !body.role) {
    return NextResponse.json(
      { error: "name, email and role are required" },
      { status: 400 },
    );
  }

  // In mock mode we just echo back — real API will persist
  const newUser: User = {
    id: `u${Date.now()}`,
    name: body.name,
    email: body.email,
    role: body.role,
    department: body.department ?? "Unassigned",
    isActive: true,
  };

  return NextResponse.json({ data: newUser }, { status: 201 });
}
