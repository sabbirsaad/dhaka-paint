import "server-only";
import { cookies } from "next/headers";
import { SESSION_COOKIE, sessionIssuedAt, verifySessionToken } from "@/lib/auth";
import { sessionsValidAfter } from "./password";

/**
 * Full session check for pages, server actions and API routes. On top of the signature and expiry
 * check that middleware also does, it rejects sessions issued before the last password change.
 */
export async function isAdmin(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token || !(await verifySessionToken(token))) return false;
  return sessionIssuedAt(token) >= sessionsValidAfter();
}

/** Defense in depth: middleware already guards /admin and /api/admin, but re-check on every mutation. */
export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) throw new Error("Unauthorized");
}
