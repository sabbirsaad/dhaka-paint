import "server-only";
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import type { CardRow, ContentRow, FormDef, SectionKey, Submission } from "./types";
import { seedContent, seedCards, seedForms } from "./seed-data";

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "mrcolor.db");

declare global {
  var __mrcolorDb: Database.Database | undefined;
}

// Snapshot made by `npm run demo:snapshot`. A host without a persistent disk (e.g. a Netlify demo)
// starts each new database from it instead of the built-in seed content.
const DEMO_SEED_DB = path.join(process.cwd(), "demo-data", "site.db");

function init(): Database.Database {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  if (!fs.existsSync(DB_PATH) && fs.existsSync(DEMO_SEED_DB)) fs.copyFileSync(DEMO_SEED_DB, DB_PATH);
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS content (
      key TEXT PRIMARY KEY,
      grp TEXT NOT NULL,
      label TEXT NOT NULL,
      type TEXT NOT NULL DEFAULT 'text',
      bn TEXT NOT NULL DEFAULT '',
      en TEXT NOT NULL DEFAULT '',
      sort INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      section TEXT NOT NULL,
      sort INTEGER NOT NULL DEFAULT 0,
      visible INTEGER NOT NULL DEFAULT 1,
      image TEXT,
      data TEXT NOT NULL DEFAULT '{}'
    );
    CREATE INDEX IF NOT EXISTS cards_section ON cards(section, sort);
    CREATE TABLE IF NOT EXISTS forms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      submit_label TEXT NOT NULL,
      success_title TEXT NOT NULL,
      success_message TEXT NOT NULL,
      fields TEXT NOT NULL DEFAULT '[]',
      active INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      form_id INTEGER NOT NULL REFERENCES forms(id) ON DELETE CASCADE,
      data TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
      is_read INTEGER NOT NULL DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);
  seedIfEmpty(db);
  return db;
}

function seedIfEmpty(db: Database.Database) {
  const tx = db.transaction(() => {
    // Content: insert every built-in key that is missing. On a new database that is all of them; on an
    // existing one it only adds fields introduced later (e.g. site_title). Rows already there are never touched.
    const ins = db.prepare("INSERT OR IGNORE INTO content (key, grp, label, type, bn, en, sort) VALUES (?,?,?,?,?,?,?)");
    seedContent.forEach((r, i) => ins.run(r.key, r.group, r.label, r.type, r.bn, r.en, r.sort ?? i));
    const hasCards = (db.prepare("SELECT COUNT(*) c FROM cards").get() as { c: number }).c > 0;
    if (!hasCards) {
      const ins = db.prepare("INSERT INTO cards (section, sort, visible, image, data) VALUES (?,?,1,?,?)");
      for (const [section, items] of Object.entries(seedCards)) {
        items.forEach((it, i) => ins.run(section, i, it.image ?? null, JSON.stringify(it.data)));
      }
    }
    const hasForms = (db.prepare("SELECT COUNT(*) c FROM forms").get() as { c: number }).c > 0;
    if (!hasForms) {
      const ins = db.prepare(
        "INSERT INTO forms (slug, title, description, submit_label, success_title, success_message, fields, active) VALUES (?,?,?,?,?,?,?,1)"
      );
      for (const f of seedForms) {
        ins.run(
          f.slug,
          JSON.stringify(f.title),
          JSON.stringify(f.description),
          JSON.stringify(f.submit_label),
          JSON.stringify(f.success_title),
          JSON.stringify(f.success_message),
          JSON.stringify(f.fields)
        );
      }
    }
  });
  tx();
}

export function db(): Database.Database {
  if (!globalThis.__mrcolorDb) globalThis.__mrcolorDb = init();
  return globalThis.__mrcolorDb;
}

/* ---------------- settings (private key/value, e.g. the admin password hash) ---------------- */

export function getSetting(key: string): string | null {
  const r = db().prepare("SELECT value FROM settings WHERE key = ?").get(key) as { value: string } | undefined;
  return r ? r.value : null;
}

export function setSettings(values: Record<string, string>) {
  const st = db().prepare("INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value");
  db().transaction(() => {
    for (const [k, v] of Object.entries(values)) st.run(k, v);
  })();
}

/* ---------------- content ---------------- */

type ContentDb = Omit<ContentRow, "group"> & { grp: string };
const toContent = (r: ContentDb): ContentRow => ({ ...r, group: r.grp });

export function getAllContent(): ContentRow[] {
  return (db().prepare("SELECT * FROM content ORDER BY grp, sort").all() as ContentDb[]).map(toContent);
}

/** Brand name and logo, resolved the same way the public site resolves them (bn, then en, then default). */
/** A single (non-localized) content value, resolved like the public site does: bn, then en, then the fallback. */
export function getPlain(key: string, fallback: string): string {
  const r = db().prepare("SELECT bn, en FROM content WHERE key = ?").get(key) as { bn: string; en: string } | undefined;
  return (r && (r.bn || r.en).trim()) || fallback;
}

/** Brand name and logo, resolved the same way the public site resolves them. */
export function getBrand(): { name: string; logo: string } {
  return { name: getPlain("brand_name", "Dhaka Paint"), logo: getPlain("logo", "/assets/images/logo.jpg") };
}

/** Browser tab icon: the uploaded favicon (Admin → Content → Brand), or the logo when none is set. */
export function getFavicon(): string {
  const v = getPlain("favicon", "") || getBrand().logo;
  return /^(https?:)?\/\//.test(v) || v.startsWith("/") ? v : "/" + v;
}

/** Dictionary { key: { bn, en } } for rendering. */
export function getContentDict(): Record<string, { bn: string; en: string }> {
  const out: Record<string, { bn: string; en: string }> = {};
  for (const r of db().prepare("SELECT key, bn, en FROM content").all() as { key: string; bn: string; en: string }[]) {
    out[r.key] = { bn: r.bn, en: r.en };
  }
  return out;
}

export function updateContent(items: { key: string; bn: string; en: string }[]) {
  const st = db().prepare("UPDATE content SET bn = ?, en = ? WHERE key = ?");
  db().transaction(() => items.forEach((i) => st.run(i.bn, i.en, i.key)))();
}

/* ---------------- cards ---------------- */

type CardDb = { id: number; section: string; sort: number; visible: number; image: string | null; data: string };
const toCard = (r: CardDb): CardRow => ({
  id: r.id,
  section: r.section as SectionKey,
  sort: r.sort,
  visible: !!r.visible,
  image: r.image,
  data: JSON.parse(r.data),
});

export function getCards<T = Record<string, unknown>>(section: SectionKey, opts: { includeHidden?: boolean } = {}) {
  const sql = opts.includeHidden
    ? "SELECT * FROM cards WHERE section = ? ORDER BY sort, id"
    : "SELECT * FROM cards WHERE section = ? AND visible = 1 ORDER BY sort, id";
  return (db().prepare(sql).all(section) as CardDb[]).map(toCard) as CardRow<T>[];
}

/** All visible cards grouped by section. */
export function getAllCards(): Record<SectionKey, CardRow[]> {
  const out = {} as Record<SectionKey, CardRow[]>;
  for (const r of db().prepare("SELECT * FROM cards WHERE visible = 1 ORDER BY section, sort, id").all() as CardDb[]) {
    const c = toCard(r);
    (out[c.section] ||= []).push(c);
  }
  return out;
}

export function getCard(id: number): CardRow | null {
  const r = db().prepare("SELECT * FROM cards WHERE id = ?").get(id) as CardDb | undefined;
  return r ? toCard(r) : null;
}

export function createCard(section: SectionKey, input: { image?: string | null; data: object; visible?: boolean }) {
  const max = db().prepare("SELECT COALESCE(MAX(sort), -1) m FROM cards WHERE section = ?").get(section) as { m: number };
  const res = db()
    .prepare("INSERT INTO cards (section, sort, visible, image, data) VALUES (?,?,?,?,?)")
    .run(section, max.m + 1, input.visible === false ? 0 : 1, input.image ?? null, JSON.stringify(input.data));
  return Number(res.lastInsertRowid);
}

export function updateCard(id: number, input: { image?: string | null; data?: object; visible?: boolean }) {
  const cur = getCard(id);
  if (!cur) throw new Error("Card not found");
  db()
    .prepare("UPDATE cards SET image = ?, data = ?, visible = ? WHERE id = ?")
    .run(
      input.image !== undefined ? input.image : cur.image,
      JSON.stringify(input.data ?? cur.data),
      (input.visible ?? cur.visible) ? 1 : 0,
      id
    );
}

export function deleteCard(id: number) {
  db().prepare("DELETE FROM cards WHERE id = ?").run(id);
}

/** Persist a new order: ids in desired order. */
export function reorderCards(section: SectionKey, ids: number[]) {
  const st = db().prepare("UPDATE cards SET sort = ? WHERE id = ? AND section = ?");
  db().transaction(() => ids.forEach((id, i) => st.run(i, id, section)))();
}

/* ---------------- forms ---------------- */

type FormDb = Record<keyof FormDef, string | number>;
const toForm = (r: FormDb): FormDef => ({
  id: r.id as number,
  slug: r.slug as string,
  title: JSON.parse(r.title as string),
  description: JSON.parse(r.description as string),
  submit_label: JSON.parse(r.submit_label as string),
  success_title: JSON.parse(r.success_title as string),
  success_message: JSON.parse(r.success_message as string),
  fields: JSON.parse(r.fields as string),
  active: !!r.active,
});

export function getForms(): FormDef[] {
  return (db().prepare("SELECT * FROM forms ORDER BY id").all() as FormDb[]).map(toForm);
}
export function getForm(idOrSlug: number | string): FormDef | null {
  const r = (
    typeof idOrSlug === "number"
      ? db().prepare("SELECT * FROM forms WHERE id = ?").get(idOrSlug)
      : db().prepare("SELECT * FROM forms WHERE slug = ?").get(idOrSlug)
  ) as FormDb | undefined;
  return r ? toForm(r) : null;
}

export function saveForm(f: Omit<FormDef, "id"> & { id?: number }): number {
  const vals = [
    f.slug,
    JSON.stringify(f.title),
    JSON.stringify(f.description),
    JSON.stringify(f.submit_label),
    JSON.stringify(f.success_title),
    JSON.stringify(f.success_message),
    JSON.stringify(f.fields),
    f.active ? 1 : 0,
  ];
  if (f.id) {
    db()
      .prepare(
        "UPDATE forms SET slug=?, title=?, description=?, submit_label=?, success_title=?, success_message=?, fields=?, active=? WHERE id=?"
      )
      .run(...vals, f.id);
    return f.id;
  }
  const res = db()
    .prepare(
      "INSERT INTO forms (slug, title, description, submit_label, success_title, success_message, fields, active) VALUES (?,?,?,?,?,?,?,?)"
    )
    .run(...vals);
  return Number(res.lastInsertRowid);
}

export function deleteForm(id: number) {
  db().prepare("DELETE FROM forms WHERE id = ?").run(id);
}

/* ---------------- submissions ---------------- */

type SubDb = { id: number; form_id: number; data: string; created_at: string; is_read: number };
const toSub = (r: SubDb): Submission => ({ ...r, data: JSON.parse(r.data), is_read: !!r.is_read });

/** Validates against the form definition. Returns errors keyed by field name, or the new id. */
export function createSubmission(
  slug: string,
  raw: Record<string, unknown>
): { ok: true; id: number } | { ok: false; errors: Record<string, string> } {
  const form = getForm(slug);
  if (!form || !form.active) return { ok: false, errors: { _form: "Form not found" } };
  const data: Record<string, string> = {};
  const errors: Record<string, string> = {};
  for (const f of form.fields) {
    const v = String(raw[f.name] ?? "").trim().slice(0, 5000);
    if (f.required && !v) errors[f.name] = "required";
    else if (v && f.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) errors[f.name] = "invalid";
    else if (v && f.type === "select" && f.options?.length && !f.options.some((o) => o.value === v))
      errors[f.name] = "invalid";
    data[f.name] = v;
  }
  if (Object.keys(errors).length) return { ok: false, errors };
  const res = db().prepare("INSERT INTO submissions (form_id, data) VALUES (?, ?)").run(form.id, JSON.stringify(data));
  return { ok: true, id: Number(res.lastInsertRowid) };
}

export function getSubmissions(formId?: number): (Submission & { form_slug: string })[] {
  const sql = `SELECT s.*, f.slug form_slug FROM submissions s JOIN forms f ON f.id = s.form_id
    ${formId ? "WHERE s.form_id = ?" : ""} ORDER BY s.id DESC`;
  const rows = (formId ? db().prepare(sql).all(formId) : db().prepare(sql).all()) as (SubDb & { form_slug: string })[];
  return rows.map((r) => ({ ...toSub(r), form_slug: r.form_slug }));
}

export function markSubmissionRead(id: number, read = true) {
  db().prepare("UPDATE submissions SET is_read = ? WHERE id = ?").run(read ? 1 : 0, id);
}
export function deleteSubmission(id: number) {
  db().prepare("DELETE FROM submissions WHERE id = ?").run(id);
}
export function countUnread(): number {
  return (db().prepare("SELECT COUNT(*) c FROM submissions WHERE is_read = 0").get() as { c: number }).c;
}
