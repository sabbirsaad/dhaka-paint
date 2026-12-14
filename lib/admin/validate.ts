import type { FormDef, FormField, L, SectionKey } from "@/lib/types";
import { SECTION_MAP } from "@/lib/sections";
import { fieldText, makeT, type T } from "./i18n";

const EN = makeT("en");

type R<T> = { ok: true; value: T } | { ok: false; error: string };
const fail = (error: string): { ok: false; error: string } => ({ ok: false, error });

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

function toL(v: unknown, what: string, t: T, max = 5000): R<L> {
  if (!isObj(v) || typeof v.bn !== "string" || typeof v.en !== "string") return fail(t("v.expectedL", { what }));
  if (v.bn.length > max || v.en.length > max) return fail(t("v.tooLong", { what }));
  return { ok: true, value: { bn: v.bn, en: v.en } };
}

export function isSectionKey(s: string): s is SectionKey {
  return s in SECTION_MAP;
}

export function validateImage(v: unknown, t: T = EN): R<string | null> {
  if (v == null || v === "") return { ok: true, value: null };
  if (typeof v !== "string" || v.length > 500) return fail(t("v.imgInvalid"));
  const s = v.trim();
  if (!/^(\/(?!\/)|https?:\/\/|assets\/)/i.test(s) || /[\s<>"']/.test(s)) return fail(t("v.imgFormat"));
  return { ok: true, value: s };
}

export function validateCardData(section: SectionKey, raw: unknown, t: T = EN): R<Record<string, unknown>> {
  const spec = SECTION_MAP[section];
  if (!isObj(raw)) return fail(t("v.invalidData"));
  const out: Record<string, unknown> = {};
  for (const f of spec.fields) {
    const v = raw[f.name];
    const what = fieldText(f.label, t.lang);
    switch (f.kind) {
      case "l-text":
      case "l-textarea": {
        const r = toL(v, what, t);
        if (!r.ok) return r;
        out[f.name] = r.value;
        break;
      }
      case "l-list": {
        if (!Array.isArray(v) || v.length > 100) return fail(t("v.expectedList", { what }));
        const items: L[] = [];
        for (const it of v) {
          const r = toL(it, what, t, 1000);
          if (!r.ok) return r;
          items.push(r.value);
        }
        out[f.name] = items;
        break;
      }
      case "text": {
        if (typeof v !== "string" || v.length > 1000) return fail(t("v.expectedText", { what }));
        out[f.name] = v.trim();
        break;
      }
      case "number": {
        const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
        if (!Number.isFinite(n)) return fail(t("v.number", { what }));
        out[f.name] = n;
        break;
      }
      case "color": {
        if (typeof v !== "string" || !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v.trim())) return fail(t("v.hex", { what }));
        out[f.name] = v.trim();
        break;
      }
    }
  }
  return { ok: true, value: out };
}

const FIELD_TYPES = ["text", "tel", "email", "number", "date", "select", "textarea"];

export function validateForm(raw: unknown, t: T = EN): R<Omit<FormDef, "id">> {
  if (!isObj(raw)) return fail(t("v.invalidForm"));
  const slug = typeof raw.slug === "string" ? raw.slug.trim() : "";
  if (!/^[a-z0-9][a-z0-9_-]{0,59}$/.test(slug)) return fail(t("v.slug"));
  const keys = ["title", "description", "submit_label", "success_title", "success_message"] as const;
  const l = {} as Record<(typeof keys)[number], L>;
  for (const k of keys) {
    const r = toL(raw[k], t(`forms.f.${k}`), t);
    if (!r.ok) return r;
    l[k] = r.value;
  }
  if (!Array.isArray(raw.fields) || raw.fields.length > 60) return fail(t("v.invalidFields"));
  const fields: FormField[] = [];
  const seen = new Set<string>();
  for (const [i, f] of raw.fields.entries()) {
    if (!isObj(f)) return fail(t("v.fieldInvalid", { i: i + 1 }));
    const name = typeof f.name === "string" ? f.name.trim() : "";
    if (!/^[a-z0-9_]+$/.test(name)) return fail(t("v.fieldName", { i: i + 1 }));
    if (seen.has(name)) return fail(t("v.dupName", { name }));
    seen.add(name);
    if (typeof f.type !== "string" || !FIELD_TYPES.includes(f.type)) return fail(t("v.badType", { name }));
    const label = toL(f.label, t("v.fieldLabel", { name }), t, 300);
    if (!label.ok) return label;
    const ph = toL(f.placeholder, t("v.fieldPh", { name }), t, 300);
    if (!ph.ok) return ph;
    const field: FormField = {
      name,
      label: label.value,
      placeholder: ph.value,
      type: f.type as FormField["type"],
      required: f.required === true,
    };
    if (f.type === "select") {
      if (!Array.isArray(f.options) || f.options.length === 0) return fail(t("v.needOption", { name }));
      const vals = new Set<string>();
      field.options = [];
      for (const o of f.options) {
        if (!isObj(o) || typeof o.value !== "string" || !o.value.trim()) return fail(t("v.optValue", { name }));
        const ol = toL(o.label, t("v.optLabel", { name }), t, 300);
        if (!ol.ok) return ol;
        const value = o.value.trim();
        if (vals.has(value)) return fail(t("v.dupOpt", { name, value }));
        vals.add(value);
        field.options.push({ value, label: ol.value });
      }
    }
    fields.push(field);
  }
  return { ok: true, value: { slug, ...l, fields, active: raw.active !== false } };
}
