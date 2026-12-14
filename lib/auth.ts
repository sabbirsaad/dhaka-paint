// Minimal admin auth: HMAC-signed session cookie.
// Uses Web Crypto so it works in both middleware (edge) and node runtimes.
// Password checking lives in lib/admin/password.ts (needs the database, so node only).

export const SESSION_COOKIE = "mrcolor_admin";
const MAX_AGE_SEC = 60 * 60 * 24 * 7;

function secret() {
  return process.env.ADMIN_SECRET || "dev-secret-change-me-please-0123456789";
}

async function hmac(data: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const sig = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

/** Returns cookie value: "<username>.<issuedAtMs>.<expiresEpochSec>.<sig>" */
export async function createSessionToken(username: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SEC;
  const payload = `${username}.${Date.now()}.${exp}`;
  return `${payload}.${await hmac(payload)}`;
}

/** When the session was issued (ms), or 0 for tokens made before this field existed. Only meaningful after verifySessionToken. */
export function sessionIssuedAt(token: string): number {
  const parts = token.split(".");
  return parts.length >= 4 ? Number(parts[parts.length - 3]) || 0 : 0;
}

export async function verifySessionToken(token: string | undefined | null): Promise<boolean> {
  if (!token) return false;
  const i = token.lastIndexOf(".");
  if (i < 0) return false;
  const payload = token.slice(0, i);
  const sig = token.slice(i + 1);
  const exp = Number(payload.split(".").pop());
  if (!exp || exp < Date.now() / 1000) return false;
  return safeEqual(sig, await hmac(payload));
}

export const sessionCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE_SEC,
};
