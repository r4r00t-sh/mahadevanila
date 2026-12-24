import { NextResponse } from "next/server";
import {
  ADMIN_CLOAK_404_PATH,
  getAdminBasePath,
  INTERNAL_ADMIN_API_PREFIX,
  INTERNAL_ADMIN_PREFIX,
  isAdminIpAllowed,
  isInternalAdminApiPath,
  isInternalAdminPath,
  isPublicAdminPath,
} from "@/config/admin-path";
import { ADMIN_SESSION_COOKIE, verifySessionToken } from "@/lib/admin/session";

/**
 * Secret-path rewrite + session gate.
 * - Public ADMIN_BASE_PATH ↔ internal `/admin` and `/api/admin`
 * - Direct `/admin` and `/api/admin` always cloaked as the normal 404
 * - No session on the secret path (except login) → same 404
 */

const REWRITE_HEADER = "x-maha-admin-rewrite";

function stripSlash(pathname: string) {
  return pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function cloak404(request: Request) {
  const url = new URL(ADMIN_CLOAK_404_PATH, request.url);
  return NextResponse.rewrite(url);
}

function rewriteTo(request: Request, targetPath: string, search: string) {
  const target = new URL(targetPath, request.url);
  target.search = search;
  const headers = new Headers(request.headers);
  headers.set(REWRITE_HEADER, "1");
  return NextResponse.rewrite(target, { request: { headers } });
}

function clientIp(request: Request): string {
  const h = request.headers;
  return (
    h.get("cf-connecting-ip") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

function cookieValue(request: Request, name: string): string | undefined {
  const header = request.headers.get("cookie");
  if (!header) return undefined;
  for (const part of header.split(";")) {
    const [key, ...rest] = part.trim().split("=");
    if (key === name) return decodeURIComponent(rest.join("="));
  }
  return undefined;
}

export function proxy(request: Request) {
  const url = new URL(request.url);
  const pathname = stripSlash(url.pathname);
  const base = getAdminBasePath();
  const session = verifySessionToken(cookieValue(request, ADMIN_SESSION_COOKIE));
  const hasSession = Boolean(session);
  const onPublicAdmin = isPublicAdminPath(pathname, base);
  const onInternalAdmin = isInternalAdminPath(pathname) || isInternalAdminApiPath(pathname);
  const fromSecretRewrite = request.headers.get(REWRITE_HEADER) === "1";

  if (!onPublicAdmin && !onInternalAdmin) {
    return NextResponse.next();
  }

  if (!isAdminIpAllowed(clientIp(request))) {
    return cloak404(request);
  }

  if (onInternalAdmin && !fromSecretRewrite) {
    return cloak404(request);
  }
  if (onInternalAdmin && fromSecretRewrite) {
    return NextResponse.next();
  }

  const rest = pathname === base ? "" : pathname.slice(base.length);
  const isLoginSurface = rest === "/login" || rest.startsWith("/login/");
  const isLoginApi = rest === "/api/login";

  if (rest === "/api" || rest.startsWith("/api/")) {
    if (!hasSession && !isLoginApi) return cloak404(request);
    const apiRest = rest.slice("/api".length);
    return rewriteTo(request, `${INTERNAL_ADMIN_API_PREFIX}${apiRest}`, url.search);
  }

  if (isLoginSurface) {
    if (hasSession && rest === "/login") {
      return NextResponse.redirect(new URL(base, request.url));
    }
    return rewriteTo(request, `${INTERNAL_ADMIN_PREFIX}${rest || "/login"}`, url.search);
  }

  if (!hasSession) {
    return cloak404(request);
  }

  const internalPath = `${INTERNAL_ADMIN_PREFIX}${rest || ""}` || INTERNAL_ADMIN_PREFIX;
  return rewriteTo(request, internalPath, url.search);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
