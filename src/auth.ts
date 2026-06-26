import NextAuth from "next-auth";
import MicrosoftEntraID from "next-auth/providers/microsoft-entra-id";
import Credentials from "next-auth/providers/credentials";
import { db } from "@/lib/db";
import { employees, userRoleAssignments } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";
import type { SessionUser } from "@/lib/types";
import type { RoleId } from "@/lib/types";

declare module "next-auth" {
  interface Session {
    user: SessionUser;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    employeeId?: string;
  }
}

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    MicrosoftEntraID({
      clientId: process.env.AUTH_MICROSOFT_ENTRA_ID_ID!,
      clientSecret: process.env.AUTH_MICROSOFT_ENTRA_ID_SECRET!,
      issuer: process.env.AUTH_MICROSOFT_ENTRA_ID_ISSUER!,
    }),
    // Dev credentials bypass — only active when AUTH_DEV_MODE=true
    ...(process.env.AUTH_DEV_MODE === "true"
      ? [
          Credentials({
            id: "dev-credentials",
            name: "Dev Bypass",
            credentials: {
              employeeId: { label: "Employee ID", type: "text" },
            },
            async authorize(credentials) {
              if (!credentials?.employeeId) return null;
              const id = Number(credentials.employeeId);
              const [emp] = await db
                .select()
                .from(employees)
                .where(eq(employees.id, id))
                .limit(1);
              if (!emp) return null;
              return {
                id: String(emp.id),
                name: emp.displayName,
                email: emp.email ?? "",
              };
            },
          }),
        ]
      : []),
  ],

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        // First sign-in: resolve employee record from Entra Object ID or email
        token.employeeId = user.id;
      }
      return token;
    },

    async session({ session, token }) {
      // Load employee + max role from DB on every session refresh
      let emp: {
        id: number;
        displayName: string;
        email: string | null;
        departmentId: number | null;
      } | null = null;

      if (token.employeeId) {
        const id = Number(token.employeeId);
        const [row] = await db
          .select({
            id: employees.id,
            displayName: employees.displayName,
            email: employees.email,
            departmentId: employees.departmentId,
          })
          .from(employees)
          .where(eq(employees.id, id))
          .limit(1);
        emp = row ?? null;
      }

      if (!emp && session.user.email) {
        const [row] = await db
          .select({
            id: employees.id,
            displayName: employees.displayName,
            email: employees.email,
            departmentId: employees.departmentId,
          })
          .from(employees)
          .where(eq(employees.email, session.user.email))
          .limit(1);
        emp = row ?? null;
      }

      if (!emp) {
        // Employee not found — return minimal session, middleware will redirect
        const minimalUser: SessionUser = {
          id: 0,
          displayName: session.user.name ?? "Unknown",
          email: session.user.email ?? null,
          departmentId: null,
          maxRoleId: 1,
        };
        session.user = minimalUser;
        return session;
      }

      // Compute max role id
      const [roleRow] = await db
        .select({ maxRoleId: sql<number>`MAX(role_id)` })
        .from(userRoleAssignments)
        .where(eq(userRoleAssignments.employeeId, emp.id));

      const maxRoleId = (roleRow?.maxRoleId ?? 1) as RoleId;

      const sessionUser: SessionUser = {
        id: emp.id,
        displayName: emp.displayName,
        email: emp.email,
        departmentId: emp.departmentId,
        maxRoleId,
      };
      session.user = sessionUser;

      return session;
    },
  },

  pages: {
    signIn: "/login",
  },

  secret: process.env.AUTH_SECRET,
});
