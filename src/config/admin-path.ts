/** UI preview: admin lives at filesystem `/admin` with no secret rewrite. */

export const DEFAULT_ADMIN_BASE_PATH = "/admin";
export const INTERNAL_ADMIN_PREFIX = "/admin";
export const INTERNAL_ADMIN_API_PREFIX = "/api/admin";
export const ADMIN_CLOAK_404_PATH = "/__maha_admin_cloak";

export function normalizeAdminBasePath(_raw?: string | null): string {
  return DEFAULT_ADMIN_BASE_PATH;
}

export function getAdminBasePath(): string {
  return DEFAULT_ADMIN_BASE_PATH;
}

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

export function adminApiPath(subpath: string): string {
  let clean = subpath.startsWith("/") ? subpath : `/${subpath}`;
  if (clean.startsWith(INTERNAL_ADMIN_API_PREFIX)) {
    clean = clean.slice(INTERNAL_ADMIN_API_PREFIX.length) || "";
  }
  clean = clean.replace(/^\//, "");
  return `${getAdminBasePath()}/api/${clean}`;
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
  return [];
}

export function isAdminIpAllowed(_ip: string): boolean {
  return true;
}
