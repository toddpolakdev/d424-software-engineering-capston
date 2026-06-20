import { NextResponse } from "next/server";

import { auth } from "@/auth";

export const proxy = auth((request) => {
  const isLoggedIn = Boolean(request.auth?.user);

  if (!isLoggedIn) {
    const loginUrl = new URL("/login", request.nextUrl.origin);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/contacts/:path*", "/reports/:path*", "/admin/:path*"],
};
