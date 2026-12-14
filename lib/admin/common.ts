// Client-safe helpers shared by admin server and client code.
import type { L } from "@/lib/types";

/** Cookie that remembers whether the admin sidebar is collapsed ("collapsed" | "open"). */
export const SIDEBAR_COOKIE = "mrcolor_admin_sidebar";

export type ActionResult = { ok: true; id?: number; message?: string } | { ok: false; error: string };

export function zipLines(bn: string, en: string): L[] {
  const a = bn.split(/\r?\n/);
  const b = en.split(/\r?\n/);
  const n = Math.max(a.length, b.length);
  const out: L[] = [];
  for (let i = 0; i < n; i++) {
    const item = { bn: (a[i] ?? "").trim(), en: (b[i] ?? "").trim() };
    if (item.bn || item.en) out.push(item);
  }
  return out;
}

export function unzipLines(list: unknown): { bn: string; en: string } {
  if (!Array.isArray(list)) return { bn: "", en: "" };
  return {
    bn: list.map((x) => String((x as L)?.bn ?? "")).join("\n"),
    en: list.map((x) => String((x as L)?.en ?? "")).join("\n"),
  };
}

export function fmtDhaka(iso: string, lang: "en" | "bn" = "en"): string {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
    timeZone: "Asia/Dhaka",
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(d);
}

export function waNumber(phone: string): string | null {
  let d = phone.replace(/\D/g, "");
  if (d.length < 8) return null;
  if (d.startsWith("00")) d = d.slice(2);
  else if (d.startsWith("0")) d = "88" + d;
  return d;
}

export function mediaSrc(v: string | null | undefined): string {
  if (!v) return "";
  if (/^(https?:)?\/\//.test(v) || v.startsWith("/") || v.startsWith("data:")) return v;
  return "/" + v;
}

export function labelOf(l: L | undefined, fallback: string): string {
  return (l?.en || l?.bn || fallback).trim();
}
