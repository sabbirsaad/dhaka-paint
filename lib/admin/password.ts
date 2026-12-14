import "server-only";
import { randomBytes, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { safeEqual } from "@/lib/auth";
import { getSetting, setSettings } from "@/lib/db";

// The admin password set in the panel is stored as a salted scrypt hash in the settings table.
// Until one is set, the password comes from ADMIN_PASSWORD (or the "admin123" default).
// To forget a panel-set password, delete the "admin_password_hash" setting (see README).

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, keylen: number) => Promise<Buffer>;
const KEYLEN = 64;
export const HASH_KEY = "admin_password_hash";
export const VALID_AFTER_KEY = "sessions_valid_after";
export const MIN_PASSWORD_LENGTH = 8;

export function adminUsername() {
  return process.env.ADMIN_USERNAME || "admin";
}

/** Where the current password comes from: set in the panel, from the env file, or the built-in default. */
export function passwordSource(): "panel" | "env" | "default" {
  if (getSetting(HASH_KEY)) return "panel";
  return process.env.ADMIN_PASSWORD ? "env" : "default";
}

async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16);
  const hash = await scrypt(password, salt, KEYLEN);
  return `scrypt$${salt.toString("hex")}$${hash.toString("hex")}`;
}

async function matchesHash(password: string, stored: string): Promise<boolean> {
  const [algo, saltHex, hashHex] = stored.split("$");
  if (algo !== "scrypt" || !saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await scrypt(password, Buffer.from(saltHex, "hex"), expected.length);
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function checkPassword(password: string): Promise<boolean> {
  const stored = getSetting(HASH_KEY);
  if (stored) return matchesHash(password, stored);
  return safeEqual(password, process.env.ADMIN_PASSWORD || "admin123");
}

export async function checkCredentials(username: string, password: string): Promise<boolean> {
  const passOk = await checkPassword(password); // always run, so timing doesn't reveal a valid username
  return safeEqual(username, adminUsername()) && passOk;
}

/** Saves the new password and ends every session issued before now. */
export async function setAdminPassword(password: string): Promise<void> {
  setSettings({ [HASH_KEY]: await hashPassword(password), [VALID_AFTER_KEY]: String(Date.now()) });
}

/** Sessions issued before this time (ms) are no longer accepted. */
export function sessionsValidAfter(): number {
  return Number(getSetting(VALID_AFTER_KEY)) || 0;
}
