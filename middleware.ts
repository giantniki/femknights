import { NextResponse, type NextRequest } from "next/server";

/**
 * Every page lives in app/[lang]. Dutch is served at /nl/...; English keeps
 * the plain addresses, which are quietly mapped onto /en/... here. Anyone
 * typing /en/... is sent to the plain address, so each page has one URL.
 */
export function middleware(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  if (pathname === "/nl" || pathname.startsWith("/nl/")) {
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  url.search = search;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: not Next's own files, the pictures and films, or anything
  // with a file extension.
  matcher: ["/((?!_next/|img/|video/|api/|.*\\.[^/]+$).*)"],
};
