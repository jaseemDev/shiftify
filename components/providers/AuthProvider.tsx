'use client'
import { useAuthStore } from "@/store/authStore";
import { AuthUser } from "@/types";
import { useSession } from "next-auth/react";
import React, { ReactNode, useEffect } from "react";

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const { data: session, status } = useSession();
  const { setUser, setLoading, clearUser } = useAuthStore();

  useEffect(() => {
    if (status === "loading") {
      setLoading(true);
      return;
    }

    if (status === "authenticated" && session?.user) {
      const authUser: AuthUser = {
        id: session.user.id,
        email: session.user.email ?? "",
        name: session.user.name ?? "",
        role: session.user.role,
      };
      setUser(authUser);
    } else {
      clearUser();
    }
  }, [session, status, setUser, setLoading, clearUser]);

  return <>{children}</>;
};

export default AuthProvider;
