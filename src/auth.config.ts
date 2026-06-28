import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import type { NextAuthConfig } from "next-auth";

/**
 * Edge-safe auth configuration.
 *
 * This file must NOT import the database (mysql2) or any Node-only module,
 * because it is consumed by middleware.ts which runs in the Edge runtime.
 * DB-backed providers (dev Credentials) and the session callback live in
 * auth.ts, which only runs in the Node.js runtime.
 */
export const authConfig = {
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID!,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET!,
      issuer: process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER!,
    }),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // First sign-in: persist the employee id resolved by the provider/authorize.
        token.employeeId = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (token.employeeId && session.user) {
        (session.user as unknown as { id?: string }).id = String(token.employeeId);
      }
      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.AUTH_SECRET,
} satisfies NextAuthConfig;
