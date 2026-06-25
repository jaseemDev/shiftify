import { User } from "@/types";

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    name: "Aisha Al Mansoori",
    email: "aishaalmansoori@mailinator.com",
    role: "admin",
    department: "Operations",
    isActive: true,
    avatarUrl: undefined,
  },
  {
    id: "u2",
    name: "Ravi Menon",
    email: "ravimenon@mailinator.com",
    role: "user",
    department: "Security",
    isActive: true,
    avatarUrl: undefined,
  },
  {
    id: "u3",
    name: "Sara Khalid",
    email: "sarakhalid@mailinator.com",
    role: "user",
    department: "Security",
    isActive: true,
    avatarUrl: undefined,
  },
  {
    id: "u4",
    name: "James Okafor",
    email: "jamesokafor@mailinator.com",
    role: "user",
    department: "Facilities",
    isActive: true,
    avatarUrl: undefined,
  },
  {
    id: "u5",
    name: "Priya Nair",
    email: "priyanair@mailinator.com",
    role: "user",
    department: "Facilities",
    isActive: true,
    avatarUrl: undefined,
  },
];

// Lookup helpers -0(1) access by id
export const USERS_BY_ID = Object.fromEntries(
  MOCK_USERS.map((u) => [u.id]),
) as Record<string, User>;
