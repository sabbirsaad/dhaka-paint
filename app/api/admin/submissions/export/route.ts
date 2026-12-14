import { NextResponse } from "next/server";
import { getForm, getForms, getSubmissions } from "@/lib/db";
import { isAdmin } from "@/lib/admin/session";
import { fmtDhaka, labelOf } from "@/lib/admin/common";

export const dynamic = "force-dynamic";

function cell(v: string): string {
  let s = v;
  if (/^[=@\t\r]/.test(s) || /^[+-][^\d\s]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export async function GET(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const formParam = new URL(req.url).searchParams.get("form");
  const formId = formParam ? Number(formParam) : undefined;
  const form = formId ? getForm(formId) : null;
  if (formParam && !form) return NextResponse.json({ error: "Form not found" }, { status: 404 });

  const subs = getSubmissions(form?.id);
  const fields = form ? form.fields : getForms().flatMap((f) => f.fields);
  const cols: { key: string; label: string }[] = [];
  for (const f of fields) if (!cols.some((c) => c.key === f.name)) cols.push({ key: f.name, label: labelOf(f.label, f.name) });
  for (const s of subs) for (const k of Object.keys(s.data)) if (!cols.some((c) => c.key === k)) cols.push({ key: k, label: k });

  const head = ["ID", "Date (Asia/Dhaka)", "Form", "Status", ...cols.map((c) => c.label)];
  const lines = [head.map(cell).join(",")];
  for (const s of subs) {
    lines.push(
      [String(s.id), fmtDhaka(s.created_at), s.form_slug, s.is_read ? "read" : "unread", ...cols.map((c) => s.data[c.key] ?? "")]
        .map(cell)
        .join(",")
    );
  }
  const name = `submissions-${form?.slug ?? "all"}-${new Date().toISOString().slice(0, 10)}.csv`;
  return new Response("﻿" + lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${name}"`,
      "Cache-Control": "no-store",
    },
  });
}
