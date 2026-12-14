"use server";
import { cookies } from "next/headers";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/auth";
import { MIN_PASSWORD_LENGTH, adminUsername, checkPassword, setAdminPassword } from "./password";
import { requireAdmin } from "./session";
import type { ActionResult } from "./common";
import { getT } from "./lang-server";

const MAX_PASSWORD_LENGTH = 200;

export async function changePasswordAction(input: { current: unknown; next: unknown; confirm: unknown }): Promise<ActionResult> {
  const t = await getT();
  try {
    await requireAdmin();
  } catch {
    return { ok: false, error: t("act.expired") };
  }
  const current = typeof input?.current === "string" ? input.current : "";
  const next = typeof input?.next === "string" ? input.next : "";
  const confirm = typeof input?.confirm === "string" ? input.confirm : "";

  if (!current || !next || !confirm) return { ok: false, error: t("pw.fillAll") };
  if (next.length < MIN_PASSWORD_LENGTH) return { ok: false, error: t("pw.tooShort", { n: MIN_PASSWORD_LENGTH }) };
  if (next.length > MAX_PASSWORD_LENGTH) return { ok: false, error: t("pw.tooLong", { n: MAX_PASSWORD_LENGTH }) };
  if (next !== confirm) return { ok: false, error: t("pw.mismatch") };

  if (!(await checkPassword(current))) {
    await new Promise((r) => setTimeout(r, 500)); // slow down guessing, like the login route
    return { ok: false, error: t("pw.wrongCurrent") };
  }
  if (next === current) return { ok: false, error: t("pw.same") };

  // Saving ends every existing session; give this browser a fresh one so the admin stays signed in here.
  await setAdminPassword(next);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, await createSessionToken(adminUsername()), sessionCookieOptions);
  return { ok: true, message: t("pw.changed") };
}
