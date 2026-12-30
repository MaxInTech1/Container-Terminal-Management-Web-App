import { NextResponse, type NextRequest } from "next/server"

import { SESSION_COOKIE } from "@/lib/session-cookie"

/**
 * Login gate: runs on the server before a page renders.
 * - No session cookie -> redirect to /login (remembers the requested page).
 * - Already signed in and visiting /login -> go to the yard overview.
 *
 * This is an optimistic check for the demo auth in lib/session.ts.
 * With a real backend, validate the session token here (or in your API).
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const loggedIn = request.cookies.has(SESSION_COOKIE)

  if (pathname === "/login") {
    return loggedIn
      ? NextResponse.redirect(new URL("/", request.url))
      : NextResponse.next()
  }

  if (!loggedIn) {
    const loginUrl = new URL("/login", request.url)
    loginUrl.searchParams.set("next", `${pathname}${search}`)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
}

export const config = {
  // Run on pages, but skip Next.js internals and static files.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
