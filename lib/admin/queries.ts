import "server-only";
import { db } from "@/lib/db";

export function submissionCountsByForm(): Record<number, { total: number; unread: number }> {
  const rows = db()
    .prepare("SELECT form_id, COUNT(*) total, SUM(CASE WHEN is_read = 0 THEN 1 ELSE 0 END) unread FROM submissions GROUP BY form_id")
    .all() as { form_id: number; total: number; unread: number }[];
  return Object.fromEntries(rows.map((r) => [r.form_id, { total: r.total, unread: r.unread }]));
}
