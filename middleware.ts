import { NextRequest, NextResponse } from "next/server";

const CANONICAL_HOST = "johnwayneairportlimousine.com";

export function middleware(req:NextRequest){
  const { pathname } = req.nextUrl;

  const redirectTo = (targetPath:string) => {
    const url = req.nextUrl.clone();
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    url.port = "";
    url.pathname = targetPath;
    url.search = "";
    return NextResponse.redirect(url, 301);
  };

  const cityMatch = pathname.match(/^\/Airport-Limousine-(.+)-California\.html$/i);
  if(cityMatch){
    const rawSlug = cityMatch[1].replace(/_/g,"-").replace(/\s+/g,"-").toLowerCase();
    // Preserve legacy links using the common Laguna Niguel spelling variant.
    const slug = rawSlug === "laguna-nigel" ? "laguna-niguel" : rawSlug;
    return redirectTo(`/routes/${slug}`);
  }

  const legacyMap:Record<string,string> = {
    "/contact-us":"/contact",
    "/contact.html":"/contact",
    "/contactus":"/contact",
    "/get-in-touch":"/contact",
    "/index.html":"/",
    "/long-beach-airport-limousine.html":"/airport-transfers/sna-to-long-beach-airport",
    "/john-wayne-airport-limousine.html":"/",
    "/orange-county-limousine.html":"/service-areas",
    "/los-angeles-limousine.html":"/service-areas",
    "/lax-airport-limousine.html":"/airport-transfers/sna-to-lax",
    "/san-diego-limousine.html":"/service-areas",
    "/contact-john-wayne-airport-limousine.html":"/",
    "/john-wayne-airport-limousine-gallery.html":"/fleet",
    "/about-john-wayne-airport-limousine.html":"/"
  };

  const target = legacyMap[pathname.toLowerCase()];
  if(target) return redirectTo(target);

  const forwardedProto = req.headers.get("x-forwarded-proto");
  // Render only the authenticated Vercel preview on its generated hosts for QA.
  // Production host normalization and historical redirects remain unchanged.
  const isPreviewHost = process.env.VERCEL_ENV === "preview" &&
    req.nextUrl.hostname.endsWith(".vercel.app") &&
    (req.nextUrl.hostname === process.env.VERCEL_URL ||
     req.nextUrl.hostname === process.env.VERCEL_BRANCH_URL);
  if(isPreviewHost && (!forwardedProto || forwardedProto === "https")){
    const response = NextResponse.next();
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    return response;
  }
  if(req.nextUrl.hostname !== CANONICAL_HOST || (forwardedProto && forwardedProto !== "https")){
    return redirectTo(pathname);
  }

  return NextResponse.next();
}

export const config = { matcher:["/:path*"] };
