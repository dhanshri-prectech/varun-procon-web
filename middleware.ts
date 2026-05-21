import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("accessToken")?.value;

  const isAuthPage = request.nextUrl.pathname === "/";
  const isDashboardRoute =
    request.nextUrl.pathname.startsWith("/dashboard");

  // Not logged in → redirect to login
  if (isDashboardRoute && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Already logged in → prevent going back to login
  if (isAuthPage && token) {
    return NextResponse.redirect(
      new URL("/dashboard/landing", request.url),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"],
};