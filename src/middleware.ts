import { NextRequest, NextResponse } from "next/server";

const PROTECTED_PREFIXES = ["/auction", "/auctions", "/search"];

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some((p) => pathname.startsWith(p));

  if (!isProtected) {
    return NextResponse.next();
  }

  const session = req.cookies.get("fia_user_session")?.value;
  if (!session) {
    const loginUrl = new URL("/login", req.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/auction/:path*", "/auctions/:path*", "/search/:path*"],
};
