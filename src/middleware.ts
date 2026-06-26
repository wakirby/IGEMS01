import NextAuth from "next-auth";
import { authConfig } from "./auth.config";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Edge-safe auth instance — uses authConfig only (no database imports).
const { auth } = NextAuth(authConfig);

// Public paths — no authentication required
const PUBLIC_PATHS = ["/login", "/api/auth"];

export default auth(function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isPublic = PUBLIC_PATHS.some(
    (p) => pathname === p || pathname.startsWith(p + "/")
  );

  // NextAuth augments the request with auth() — cast to access session
  const session = (req as NextRequest & { auth?: { user?: { id?: number } } })
    .auth;

  if (!isPublic && !session?.user?.id) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("callbackUrl", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public/).*)"],
};
