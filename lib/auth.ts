import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { MOCK_USERS } from "@/lib/mock-data/users";
import type { AuthUser, Role } from "@/types";

export const { handlers, signIn, signOut, auth } = NextAuth({
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials) {
        const { email, password } = credentials as {
          email: string;
          password: string;
        };

        // Mock auth — find user by email, any password works for now
        // When Kotlin auth API is ready: replace this block with an API call
        const user = MOCK_USERS.find((u) => u.email === email && u.isActive);

        if (!user) return null;

        // We're ignoring password in mock mode
        // Real: hash compare here, or delegate to Kotlin /auth/login
        const _ = password;

        const authUser: AuthUser = {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        };

        return authUser;
      },
    }),
  ],

  callbacks: {
    // jwt callback: runs when token is created or refreshed
    // This is where we embed the role into the token
    async jwt({ token, user }) {
      if (user) {
        // 'user' is only present on first sign-in
        // We cast because NextAuth's User type doesn't know about 'role'
        const authUser = user as AuthUser;
        token.id = authUser.id;
        token.role = authUser.role;
      }
      return token;
    },

    // session callback: runs when session is read in the app
    // Exposes token fields to the client-side session object
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as Role;
      }
      return session;
    },
  },

  pages: {
    signIn: "/login", // redirect here when unauthenticated
    error: "/login", // auth errors also land here
  },

  session: {
    strategy: "jwt", // stateless — no DB session table needed
    maxAge: 8 * 60 * 60, // 8 hours — typical office shift duration
  },
});
