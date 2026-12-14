import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { isAdmin } from "@/lib/admin/session";
import { getT } from "@/lib/admin/lang-server";
import { MAX_UPLOAD_BYTES, MIME_TO_EXT, UPLOAD_DIR } from "@/lib/admin/uploads";

export async function POST(req: Request) {
  const t = await getT();
  if (!(await isAdmin())) return NextResponse.json({ error: t("act.expired") }, { status: 401 });
  let file: File | null = null;
  try {
    const f = (await req.formData()).get("file");
    if (f instanceof File) file = f;
  } catch {
    return NextResponse.json({ error: t("up.invalid") }, { status: 400 });
  }
  if (!file) return NextResponse.json({ error: t("up.noFile") }, { status: 400 });
  const ext = MIME_TO_EXT[file.type];
  if (!ext) return NextResponse.json({ error: t("up.type") }, { status: 415 });
  if (file.size > MAX_UPLOAD_BYTES) return NextResponse.json({ error: t("up.size") }, { status: 413 });
  if (file.size === 0) return NextResponse.json({ error: t("up.empty") }, { status: 400 });

  const base =
    path
      .basename(file.name, path.extname(file.name))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "image";
  const name = `${base}-${crypto.randomBytes(4).toString("hex")}.${ext}`;
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/uploads/${name}` });
}
