import { useAuthStore } from "@/store/authStore";
import { Role } from "@/types";
import { ReactNode } from "react";

interface RoleGuardProps {
  allowedRoles: Role[];
  children: ReactNode;
  fallback?: ReactNode;
}

export function RoleGuard({
  allowedRoles,
  children,
  fallback = null,
}: RoleGuardProps) {
  const { user, isLoading } = useAuthStore();
  if (isLoading) return null;

  if (!user || !allowedRoles.includes(user.role as Role)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
