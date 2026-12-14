"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { CardRow, FormDef, Lang, SectionKey } from "@/lib/types";
import defaults from "./defaults.json";

export type ContentDict = Record<string, { bn: string; en: string }>;
export type Cards = Partial<Record<SectionKey, CardRow[]>>;
type Dict = Record<string, { bn: string; en: string }>;
const DEFAULTS = defaults as Dict;

export const LANG_KEY = "mrcolor_lang";

export type BookingOpts = { service?: string; notes?: string };

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Localized text for a content key, with fallbacks (db -> built-in reference text -> inline default). */
  t: (key: string, bn?: string, en?: string) => string;
  /** Non-localized value (image path, url, phone ...). */
  plain: (key: string, fallback?: string) => string;
  has: (key: string) => boolean;
  cards: (section: SectionKey) => CardRow[];
  form: FormDef | null;
  /** localize a {bn,en} value (or pass through a string) */
  l: (v: unknown) => string;
  num: (n: number | string, grouping?: boolean) => string;
  openBooking: (opts?: BookingOpts) => void;
  closeBooking: () => void;
  bookingOpen: boolean;
  bookingPrefill: BookingOpts & { nonce: number };
  showToast: (title: string, message: string) => void;
  toast: { title: string; message: string; show: boolean };
};

const SiteCtx = createContext<Ctx | null>(null);

export function useSite(): Ctx {
  const c = useContext(SiteCtx);
  if (!c) throw new Error("useSite outside provider");
  return c;
}

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

export function SiteProvider({
  content,
  cards,
  form,
  children,
}: {
  content: ContentDict;
  cards: Cards;
  form: FormDef | null;
  children: ReactNode;
}) {
  const [lang, setLangState] = useState<Lang>("bn");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingOpts & { nonce: number }>({ nonce: 0 });
  const [toast, setToast] = useState({ title: "", message: "", show: false });
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // restore saved language after mount (server always renders bn)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === "en" || saved === "bn") setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "bn" ? "bn-BD" : "en";
    document.body.classList.toggle("lang-bn", lang === "bn");
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }, []);

  const t = useCallback(
    (key: string, bn?: string, en?: string) => {
      const row = content[key];
      if (row) {
        const v = row[lang];
        if (v !== undefined && v !== "") return v;
        if (row.bn) return row.bn;
      }
      const d = DEFAULTS[key];
      if (d) return d[lang] || d.bn;
      if (lang === "en") return en ?? bn ?? "";
      return bn ?? en ?? "";
    },
    [content, lang]
  );

  const plain = useCallback(
    (key: string, fallback = "") => {
      const row = content[key];
      return (row && (row.bn || row.en)) || fallback;
    },
    [content]
  );

  const has = useCallback((key: string) => !!content[key], [content]);

  const cardsFn = useCallback((s: SectionKey) => cards[s] ?? [], [cards]);

  const l = useCallback(
    (v: unknown): string => {
      if (v == null) return "";
      if (typeof v === "string") return v;
      if (typeof v === "number") return String(v);
      if (typeof v === "object") {
        const o = v as { bn?: string; en?: string };
        return (lang === "bn" ? o.bn || o.en : o.en || o.bn) || "";
      }
      return "";
    },
    [lang]
  );

  const num = useCallback(
    (n: number | string, grouping = true) => {
      const v = typeof n === "number" ? (grouping ? n.toLocaleString("en-US") : String(n)) : n;
      return lang === "bn" ? v.replace(/\d/g, (d) => BN_DIGITS[Number(d)]) : v;
    },
    [lang]
  );

  const openBooking = useCallback((opts?: BookingOpts) => {
    setBookingPrefill((p) => ({ ...(opts ?? {}), nonce: p.nonce + 1 }));
    setBookingOpen(true);
  }, []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  useEffect(() => {
    document.body.style.overflow = bookingOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [bookingOpen]);

  useEffect(() => {
    if (!bookingOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBookingOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [bookingOpen]);

  const showToast = useCallback((title: string, message: string) => {
    setToast({ title, message, show: true });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast((t0) => ({ ...t0, show: false })), 4500);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t,
      plain,
      has,
      cards: cardsFn,
      form,
      l,
      num,
      openBooking,
      closeBooking,
      bookingOpen,
      bookingPrefill,
      showToast,
      toast,
    }),
    [lang, setLang, t, plain, has, cardsFn, form, l, num, openBooking, closeBooking, bookingOpen, bookingPrefill, showToast, toast]
  );

  return <SiteCtx.Provider value={value}>{children}</SiteCtx.Provider>;
}

/** Number field helper for card data */
export const n = (v: unknown, d = 0): number => {
  const x = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(x) ? x : d;
};
export const s = (v: unknown): string => (typeof v === "string" ? v : v == null ? "" : String(v));
/** list of localized lines -> localized string[] */
export function lList(v: unknown, lang: Lang): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => (typeof x === "string" ? x : (x && (x[lang] || x.bn || x.en)) || "")).filter(Boolean);
}
