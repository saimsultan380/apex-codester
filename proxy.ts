import { NextResponse, type NextRequest } from "next/server";
import { publicRoutes } from "@/lib/public-routes";
import { deploymentNoindex, siteOrigin } from "@/lib/site-url";

const canonicalHost = new URL(siteOrigin).hostname;
const pages = new Set(publicRoutes);
const indexSuffix = /\/index(?:\.html?)?$/i;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = (request.headers.get("host") ?? request.nextUrl.host).toLowerCase();
  const publicHost = host === canonicalHost || host === `www.${canonicalHost}`;
  const noindex = deploymentNoindex || !publicHost;

  let path = pathname;
  try {
    const decoded = decodeURIComponent(pathname);
    if (/^\/[a-z0-9/.-]*$/i.test(decoded) && !/%(?:2f|5c)/i.test(pathname)) {
      path = decoded.toLowerCase().replace(/\/+$/, "").replace(indexSuffix, "") + "/";
    }
  } catch {
    // Invalid encodings fall through to Next.js.
  }

  const knownPage = pages.has(path);
  const destinationPath = knownPage ? path : pathname;
  const protocol = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim() ??
    request.nextUrl.protocol.replace(":", "");
  const changeOrigin = publicHost && (host !== canonicalHost || protocol !== "https");

  if (changeOrigin || (knownPage && destinationPath !== pathname)) {
    const url = changeOrigin ? new URL(siteOrigin) : new URL(request.url);
    url.pathname = destinationPath;
    url.search = search;
    return NextResponse.redirect(url, 308);
  }

  if (noindex && pathname === "/sitemap.xml") {
    return new NextResponse(null, { status: 404, headers: { "X-Robots-Tag": "noindex" } });
  }

  // The internal rewrite runs after public files and before dynamic rendering.
  const headers = new Headers(request.headers);
  headers.delete("x-apex-unknown-route");
  if (!knownPage && /^\/(?:work|services)\/[^/]+\/?$/i.test(pathname)) {
    headers.set("x-apex-unknown-route", "1");
  }
  const response = NextResponse.next({ request: { headers } });
  if (noindex) response.headers.set("X-Robots-Tag", "noindex");
  return response;
}
