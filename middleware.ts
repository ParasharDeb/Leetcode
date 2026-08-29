import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * Better Auth sets this cookie from the API origin. Cookies ignore ports, so
 * the same-host API on :8080 and this app on :3000 share it.
 */
const SESSION_COOKIE = "better-auth.session_token";

const AUTH_ROUTES = ["/login", "/signup"];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const hasSession = request.cookies.has(SESSION_COOKIE);
  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  if (isAuthRoute) {
    if (!hasSession) {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (hasSession) {
    return NextResponse.next();
  }

  // Remember where the visitor was headed so sign-in can return them there.
  const login = new URL("/login", request.url);
  if (pathname !== "/") {
    login.searchParams.set("next", `${pathname}${search}`);
  }
  return NextResponse.redirect(login);
}

export const config = {
  matcher: [
    // Everything except Next internals, the favicon and static assets.
    "/((?!_next/static|_next/image|favicon.ico|.*\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
