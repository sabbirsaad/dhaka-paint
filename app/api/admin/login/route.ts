import { NextResponse } from "next/server";
import { SESSION_COOKIE, createSessionToken, sessionCookieOptions } from "@/lib/auth";
import { checkCredentials } from "@/lib/admin/password";
import { getT } from "@/lib/admin/lang-server";

export async function POST(req: Request) {
  const t = await getT();
  let username = "";
  let password = "";
  try {
    const ct = req.headers.get("content-type") || "";
    if (ct.includes("application/json")) {
      const b = await req.json();
      username = String(b?.username ?? "");
      password = String(b?.password ?? "");
    } else {
      const f = await req.formData();
      username = String(f.get("username") ?? "");
      password = String(f.get("password") ?? "");
    }
  } catch {
    return NextResponse.json({ error: t("login.badRequest") }, { status: 400 });
  }
  if (!(await checkCredentials(username, password))) {
    await new Promise((r) => setTimeout(r, 500));
    return NextResponse.json({ error: t("login.invalid") }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSessionToken(username), sessionCookieOptions);
  return res;
}
