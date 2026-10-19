import { NextResponse, type NextRequest } from "next/server";

/*
 * English keeps its clean URLs ("/events") and is served from app/[lang] with lang=en via a rewrite.
 * Indonesian lives under "/id/...", which matches the [lang] segment directly.
 * "/en/..." is redirected to the unprefixed URL so each page has one English address.
 */
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname === "/id" || pathname.startsWith("/id/")) return NextResponse.next();

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Skip Next internals, API routes and anything with a file extension (images, icons, robots.txt…)
  matcher: ["/((?!_next/|api/|.*\\.[\\w]+$).*)"],
};
