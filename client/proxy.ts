import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PAGES } from "./constants";

export default function proxy(request: NextRequest) {
  const token = request.cookies.get("app_token")?.value;
  console.log("token in proxy", token);
  const pathname = request.nextUrl.pathname;

  if (!token && pathname.startsWith("/")) {
    return NextResponse.redirect(new URL(PAGES.signin, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
