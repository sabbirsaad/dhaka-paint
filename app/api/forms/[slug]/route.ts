import { NextResponse } from "next/server";
import { createSubmission } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ errors: { _form: "Invalid request body" } }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ errors: { _form: "Invalid request body" } }, { status: 400 });
  }
  const result = createSubmission(slug, body as Record<string, unknown>);
  if (!result.ok) return NextResponse.json({ errors: result.errors }, { status: 400 });
  return NextResponse.json({ ok: true, id: result.id });
}
