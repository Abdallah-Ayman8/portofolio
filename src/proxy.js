import { NextResponse } from "next/server";

// The URL is the language. Tell the server render which one this
// request is, so /ar arrives as lang="ar" dir="rtl" with Arabic
// content on first paint instead of flipping after hydration (CLS).
export function proxy(request) {
  const { pathname } = request.nextUrl;
  const lang = pathname === "/ar" || pathname.startsWith("/ar/") ? "ar" : "en";
  const headers = new Headers(request.headers);
  headers.set("x-portfolio-lang", lang);
  return NextResponse.next({ request: { headers } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
