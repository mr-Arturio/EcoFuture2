import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const handleI18n = createMiddleware(routing);

const gonePaths = new Set([
  "/cart/",
  "/checkout/",
  "/my-account/",
  "/sample-page/",
  "/hello-world/",
  "/14-2/",
  "/13-2/",
  "/wpms-html-sitemap/",
]);

const redirects = new Map([
  ["/contact-us/", "/contact/"],
  ["/store/", "/shop/"],
]);

function withTrailingSlash(pathname: string) {
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

function localePrefix(pathname: string) {
  if (pathname === "/en" || pathname.startsWith("/en/")) return "/en";
  return "";
}

function stripLocalePrefix(pathname: string) {
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

export default function proxy(request: NextRequest) {
  const pathname = withTrailingSlash(request.nextUrl.pathname);
  const prefix = localePrefix(pathname);
  const unprefixed = withTrailingSlash(stripLocalePrefix(pathname));

  if (gonePaths.has(unprefixed)) {
    return new NextResponse("Gone", {
      status: 410,
      headers: {
        "X-Robots-Tag": "noindex, nofollow",
      },
    });
  }

  const redirectTo = redirects.get(unprefixed);
  if (redirectTo) {
    const destination = new URL(`${prefix}${redirectTo}`, request.url);
    return NextResponse.redirect(destination, 308);
  }

  return handleI18n(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
