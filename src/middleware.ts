import { NextRequest, NextResponse } from "next/server";

const publicPaths = ["/login", "/register"];
const authApiPaths = ["/api/auth"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Allow auth API routes
  if (authApiPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Allow public pages
  if (publicPaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Check for access token cookie
  const token = req.cookies.get("accessToken")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Just check token exists — full verification happens in API routes
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)",],
};