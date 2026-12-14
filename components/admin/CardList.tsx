"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { CardRow, SectionKey } from "@/lib/types";
import { SECTION_MAP } from "@/lib/sections";
import { deleteCardAction, duplicateCardAction, reorderCardsAction, setCardVisibleAction } from "@/lib/admin/actions";
import { mediaSrc, type ActionResult } from "@/lib/admin/common";
import { useAdminLang } from "./AdminLang";
import { IconArrowDown, IconArrowUp, IconCopy, IconEdit, IconTrash } from "./Icons";

export function cardTitle(card: CardRow, field: string): { bn: string; en: string } {
  const v = card.data[field] as unknown;
  if (v && typeof v === "object") {
    const o = v as { bn?: unknown; en?: unknown };
    return { bn: String(o.bn || ""), en: String(o.en || "") };
  }
  if (typeof v === "string" || typeof v === "number") return { bn: String(v), en: "" };
  return { bn: "", en: "" };
}

export default function CardList({ section, cards }: { section: SectionKey; cards: CardRow[] }) {
  const spec = SECTION_MAP[section];
  const { lang, t, n } = useAdminLang();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [err, setErr] = useState("");
  const [info, setInfo] = useState("");

  function run(fn: () => Promise<ActionResult>) {
    setErr("");
    setInfo("");
    start(async () => {
      const r = await fn();
      if (!r.ok) setErr(r.error);
      else if (r.message) setInfo(r.message);
      router.refresh();
    });
  }
  function move(i: number, d: number) {
    const ids = cards.map((c) => c.id);
    [ids[i], ids[i + d]] = [ids[i + d], ids[i]];
    run(() => reorderCardsAction(section, ids));
  }

  if (!cards.length) return <div className="card empty">{t("cards.empty")}</div>;

  return (
    <>
      {err && <p className="notice notice-error" role="alert">{err}</p>}
      {info && <p className="notice notice-ok" role="status">{info}</p>}
      <div className="rows" style={{ marginTop: err || info ? 12 : 0, opacity: pending ? 0.7 : 1 }}>
        {cards.map((c, i) => {
          const ct = cardTitle(c, spec.titleField);
          // show the title in the admin's language first
          const [first, second] = lang === "bn" ? [ct.bn, ct.en] : [ct.en || ct.bn, ct.en ? ct.bn : ""];
          const firstLang = lang === "bn" || !ct.en ? "bn" : "en";
          const hex = c.data.hex as string | undefined;
          return (
            <div key={c.id} className={"row-item" + (c.visible ? "" : " hidden-card")}>
              {spec.hasImage && (c.image ? <img className="thumb" src={mediaSrc(c.image)} alt="" loading="lazy" /> : <div className="thumb" />)}
              {typeof hex === "string" && /^#/.test(hex) && <span className="swatch" style={{ background: hex }} />}
              <div className="row-main">
                <b lang={firstLang} className={firstLang === "bn" ? "bn" : undefined}>{first || second || t("cards.untitled", { id: c.id })}</b>
                {first && second && <span lang={firstLang === "bn" ? "en" : "bn"}>{second}</span>}
              </div>
              <label className="toggle" title={c.visible ? t("cards.visible") : t("cards.hidden")}>
                <input type="checkbox" checked={c.visible} disabled={pending} aria-label={t("cards.visible")} onChange={(e) => run(() => setCardVisibleAction(c.id, e.target.checked))} />
                <i />
              </label>
              <div className="row-actions">
                <button type="button" className="btn btn-sm btn-icon" disabled={pending || i === 0} onClick={() => move(i, -1)} aria-label={t("common.moveUp")}><IconArrowUp /></button>
                <button type="button" className="btn btn-sm btn-icon" disabled={pending || i === cards.length - 1} onClick={() => move(i, 1)} aria-label={t("common.moveDown")}><IconArrowDown /></button>
                <Link className="btn btn-sm" href={`/admin/cards/${section}/${c.id}`}><IconEdit />{t("common.edit")}</Link>
                <button type="button" className="btn btn-sm" disabled={pending} onClick={() => run(() => duplicateCardAction(c.id))}><IconCopy />{t("cards.duplicate")}</button>
                <button
                  type="button"
                  className="btn btn-sm btn-danger"
                  disabled={pending}
                  onClick={() => confirm(t("cards.confirmDeleteNamed", { name: first || second || "#" + n(c.id) })) && run(() => deleteCardAction(c.id))}
                >
                  <IconTrash />
                  {t("common.delete")}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
