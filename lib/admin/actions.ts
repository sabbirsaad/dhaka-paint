"use server";
import { revalidatePath } from "next/cache";
import {
  createCard,
  db,
  deleteCard,
  deleteForm,
  deleteSubmission,
  getAllContent,
  getCard,
  getCards,
  getForm,
  markSubmissionRead,
  reorderCards,
  saveForm,
  updateCard,
  updateContent,
} from "@/lib/db";
import { requireAdmin } from "./session";
import { isSectionKey, validateCardData, validateForm, validateImage } from "./validate";
import type { ActionResult } from "./common";
import { getT } from "./lang-server";
import type { T } from "./i18n";

function done(extra: { id?: number; message?: string } = {}): ActionResult {
  revalidatePath("/", "layout");
  return { ok: true, ...extra };
}
async function guard(fn: (t: T) => ActionResult | Promise<ActionResult>): Promise<ActionResult> {
  const t = await getT();
  try {
    await requireAdmin();
  } catch {
    return { ok: false, error: t("act.expired") };
  }
  try {
    return await fn(t);
  } catch (e) {
    console.error(e);
    return { ok: false, error: t("act.error") };
  }
}
const bad = (error: string): ActionResult => ({ ok: false, error });

/* ---------- content ---------- */
export async function saveContentAction(items: { key: string; bn: string; en: string }[]): Promise<ActionResult> {
  return guard((t) => {
    if (!Array.isArray(items) || items.length > 2000) return bad(t("act.invalid"));
    const types = new Map(getAllContent().map((r) => [r.key, r.type]));
    const clean: { key: string; bn: string; en: string }[] = [];
    for (const it of items) {
      if (!it || typeof it.key !== "string" || typeof it.bn !== "string" || typeof it.en !== "string") return bad(t("act.invalidItem"));
      const type = types.get(it.key);
      if (!type) return bad(t("act.unknownKey", { key: it.key }));
      if (it.bn.length > 50000 || it.en.length > 50000) return bad(t("act.tooLong", { key: it.key }));
      const single = type === "plain" || type === "url" || type === "image";
      clean.push({ key: it.key, bn: it.bn, en: single ? it.bn : it.en });
    }
    updateContent(clean);
    return done({ message: t("act.savedItems", { n: clean.length }) });
  });
}

/* ---------- cards ---------- */
type CardInput = { data: unknown; image: unknown; visible: boolean };

export async function createCardAction(section: string, input: CardInput): Promise<ActionResult> {
  return guard((t) => {
    if (!isSectionKey(section)) return bad(t("act.unknownSection"));
    const d = validateCardData(section, input.data, t);
    if (!d.ok) return bad(d.error);
    const img = validateImage(input.image, t);
    if (!img.ok) return bad(img.error);
    const id = createCard(section, { data: d.value, image: img.value, visible: input.visible !== false });
    return done({ id });
  });
}

export async function updateCardAction(id: number, input: CardInput): Promise<ActionResult> {
  return guard((t) => {
    const cur = getCard(Number(id));
    if (!cur) return bad(t("act.cardNotFound"));
    const d = validateCardData(cur.section, input.data, t);
    if (!d.ok) return bad(d.error);
    const img = validateImage(input.image, t);
    if (!img.ok) return bad(img.error);
    updateCard(cur.id, { data: d.value, image: img.value, visible: input.visible !== false });
    return done({ id: cur.id, message: t("common.saved") });
  });
}

export async function deleteCardAction(id: number): Promise<ActionResult> {
  return guard(() => {
    deleteCard(Number(id));
    return done();
  });
}

export async function duplicateCardAction(id: number): Promise<ActionResult> {
  return guard((t) => {
    const c = getCard(Number(id));
    if (!c) return bad(t("act.cardNotFound"));
    const newId = createCard(c.section, { data: structuredClone(c.data), image: c.image, visible: false });
    // place right after the original
    const ids = getCards(c.section, { includeHidden: true }).map((x) => x.id).filter((x) => x !== newId);
    ids.splice(ids.indexOf(c.id) + 1, 0, newId);
    reorderCards(c.section, ids);
    return done({ id: newId, message: t("act.duplicated") });
  });
}

export async function setCardVisibleAction(id: number, visible: boolean): Promise<ActionResult> {
  return guard((t) => {
    if (!getCard(Number(id))) return bad(t("act.cardNotFound"));
    updateCard(Number(id), { visible: !!visible });
    return done();
  });
}

export async function reorderCardsAction(section: string, ids: number[]): Promise<ActionResult> {
  return guard((t) => {
    if (!isSectionKey(section) || !Array.isArray(ids)) return bad(t("act.invalid"));
    const existing = getCards(section, { includeHidden: true }).map((c) => c.id);
    if (ids.length !== existing.length || !ids.every((i) => existing.includes(i))) return bad(t("act.orderStale"));
    reorderCards(section, ids);
    return done();
  });
}

/* ---------- forms ---------- */
export async function saveFormAction(id: number | null, raw: unknown): Promise<ActionResult> {
  return guard((t) => {
    const v = validateForm(raw, t);
    if (!v.ok) return bad(v.error);
    const clash = getForm(v.value.slug);
    if (clash && clash.id !== id) return bad(t("act.slugUsed", { slug: v.value.slug }));
    if (id && !getForm(id)) return bad(t("act.formNotFound"));
    const newId = saveForm({ ...v.value, id: id ?? undefined });
    return done({ id: newId, message: t("common.saved") });
  });
}

export async function deleteFormAction(id: number): Promise<ActionResult> {
  return guard(() => {
    deleteForm(Number(id));
    return done();
  });
}

/* ---------- submissions ---------- */
export async function markSubmissionAction(id: number, read: boolean): Promise<ActionResult> {
  return guard(() => {
    markSubmissionRead(Number(id), !!read);
    revalidatePath("/admin", "layout");
    return { ok: true };
  });
}

export async function deleteSubmissionAction(id: number): Promise<ActionResult> {
  return guard(() => {
    deleteSubmission(Number(id));
    revalidatePath("/admin", "layout");
    return { ok: true };
  });
}

export async function deleteSubmissionsBulkAction(ids: number[]): Promise<ActionResult> {
  return guard((t) => {
    if (!Array.isArray(ids)) return bad(t("act.invalid"));
    const st = db().prepare("DELETE FROM submissions WHERE id = ?");
    db().transaction(() => ids.forEach((i) => st.run(Number(i))))();
    revalidatePath("/admin", "layout");
    return { ok: true };
  });
}
