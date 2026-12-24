/**
 * Public admin URL prefix. Filesystem routes stay under `/admin` and `/api/admin`;
 * `src/proxy.ts` rewrites the secret path and cloaks everything else as 404.
 */

export const DEFAULT_ADMIN_BASE_PATH = "/grove-k9m2xq";
export const INTERNAL_ADMIN_PREFIX = "/admin";
export const INTERNAL_ADMIN_API_PREFIX = "/api/admin";
/** Unmatched path used by the proxy to surface the real root 404 page. */
export const ADMIN_CLOAK_404_PATH = "/__maha_admin_cloak";

const RESERVED = new Set(["/admin", "/api", "/_next", "/booking", "/book", "/media"]);

function stripTrailingSlash(path: string) {
  return path.length > 1 && path.endsWith("/") ? path.slice(0, -1) : path;
}

/** Normalize and validate ADMIN_BASE_PATH. Falls back to the default slug when invalid. */
export function normalizeAdminBasePath(raw: string | undefined | null): string {
  const fallback = DEFAULT_ADMIN_BASE_PATH;
  if (!raw) return fallback;
  let value = raw.trim();
  if (!value) return fallback;
  if (!value.startsWith("/")) value = `/${value}`;
  value = stripTrailingSlash(value.split("?")[0]!.split("#")[0]!);
  if (value.includes("//") || value.includes("..")) return fallback;
  if (!/^\/[a-zA-Z0-9][a-zA-Z0-9_-]{2,63}$/.test(value)) return fallback;
  if (RESERVED.has(value.toLowerCase())) return fallback;
  return value;
}

export function getAdminBasePath(): string {
  return normalizeAdminBasePath(
    process.env.NEXT_PUBLIC_ADMIN_BASE_PATH ?? process.env.ADMIN_BASE_PATH ?? DEFAULT_ADMIN_BASE_PATH,
  );
}

/** Public panel URL, e.g. adminPath("/bookings") → `/grove-k9m2xq/bookings`. */
export function adminPath(subpath = ""): string {
  const base = getAdminBasePath();
  if (!subpath || subpath === "/") return base;
  let clean = subpath.startsWith("/") ? subpath : `/${subpath}`;
  if (clean === INTERNAL_ADMIN_PREFIX || clean.startsWith(`${INTERNAL_ADMIN_PREFIX}/`)) {
    clean = clean.slice(INTERNAL_ADMIN_PREFIX.length) || "";
  }
  if (!clean || clean === "/") return base;
  return `${base}${clean}`;
}

/** Public admin API URL under the secret prefix: `/grove-k9m2xq/api/bookings/...`. */
export function adminApiPath(subpath: string): string {
  let clean = subpath.startsWith("/") ? subpath : `/${subpath}`;
  if (clean.startsWith(INTERNAL_ADMIN_API_PREFIX)) {
    clean = clean.slice(INTERNAL_ADMIN_API_PREFIX.length) || "";
  }
  clean = clean.replace(/^\//, "").replace(/\/$/, "");
  return `${getAdminBasePath()}/api/${clean}/`;
}

export function isInternalAdminPath(pathname: string): boolean {
  return pathname === INTERNAL_ADMIN_PREFIX || pathname.startsWith(`${INTERNAL_ADMIN_PREFIX}/`);
}

export function isInternalAdminApiPath(pathname: string): boolean {
  return pathname === INTERNAL_ADMIN_API_PREFIX || pathname.startsWith(`${INTERNAL_ADMIN_API_PREFIX}/`);
}

export function isPublicAdminPath(pathname: string, base = getAdminBasePath()): boolean {
  return pathname === base || pathname.startsWith(`${base}/`);
}

export function getAdminIpAllowlist(): string[] {
  const raw = process.env.ADMIN_IP_ALLOWLIST?.trim();
  if (!raw) return [];
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

export function isAdminIpAllowed(ip: string, allowlist = getAdminIpAllowlist()): boolean {
  if (allowlist.length === 0) return true;
  if (!ip || ip === "unknown") return false;
  return allowlist.includes(ip);
}
