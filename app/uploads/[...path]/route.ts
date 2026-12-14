import fs from "node:fs/promises";
import path from "node:path";
import { DEMO_UPLOAD_DIR, EXT_TO_MIME, UPLOAD_DIR } from "@/lib/admin/uploads";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const { path: segs } = await ctx.params;
  const notFound = () => new Response("Not found", { status: 404 });
  if (!segs?.length || segs.some((s) => !s || s.startsWith(".") || /[\\/\0]/.test(s))) return notFound();
  const mime = EXT_TO_MIME[path.extname(segs[segs.length - 1]).slice(1).toLowerCase()];
  if (!mime) return notFound();
  // Uploads first, then the read-only demo snapshot (see scripts/demo-snapshot.mjs).
  for (const dir of [UPLOAD_DIR, DEMO_UPLOAD_DIR]) {
    const root = path.resolve(dir);
    const full = path.resolve(root, ...segs);
    if (!full.startsWith(root + path.sep)) return notFound();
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
      // try the next folder
    }
  }
  return notFound();
}
