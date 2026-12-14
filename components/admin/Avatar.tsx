// Coloured initial circle shown next to a customer's name in admin tables.
// No hooks, so it works in both server and client components.
import type { FormField } from "@/lib/types";

const COLORS = ["#e11d48", "#2563eb", "#059669", "#d97706", "#7c3aed", "#0891b2", "#db2777", "#4f46e5"];

/** The same name always gets the same colour. */
function colorFor(s: string): string {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.codePointAt(0)!) >>> 0;
  return COLORS[h % COLORS.length];
}

/** Which form field holds the person's name: one called "name" (or containing it), else the first text field. */
export function nameFieldOf(fields: FormField[] | undefined): string | null {
  if (!fields?.length) return null;
  return (
    fields.find((f) => f.name === "name")?.name ??
    fields.find((f) => f.name.includes("name"))?.name ??
    fields.find((f) => f.type === "text")?.name ??
    null
  );
}

export default function Avatar({ name }: { name: string }) {
  const clean = name.trim();
  const initial = (Array.from(clean)[0] ?? "?").toUpperCase();
  return (
    <span className="avatar" style={{ background: colorFor(clean.toLowerCase()) }} aria-hidden="true">
      {initial}
    </span>
  );
}
