import fs from "node:fs/promises";
import path from "node:path";
import { EXT_TO_MIME, UPLOAD_DIR } from "@/lib/admin/uploads";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: segs } = await ctx.params;
  const notFound = () => new Response("Not found", { status: 404 });
  if (!segs?.length || segs.some((s) => !s || s.startsWith(".") || /[\\/\0]/.test(s))) return notFound();
  const root = path.resolve(UPLOAD_DIR);
  const full = path.resolve(root, ...segs);
  if (!full.startsWith(root + path.sep)) return notFound();
  const mime = EXT_TO_MIME[path.extname(full).slice(1).toLowerCase()];
  if (!mime) return notFound();
  try {
    const buf = await fs.readFile(full);
    return new Response(new Uint8Array(buf), {
      headers: {
        "Content-Type": mime,
        "Content-Length": String(buf.length),
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return notFound();
  }
}
