"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FormDef, Submission } from "@/lib/types";
import { deleteSubmissionAction, markSubmissionAction } from "@/lib/admin/actions";
import { fmtDhaka, waNumber } from "@/lib/admin/common";
import { pickL, type AdminLang } from "@/lib/admin/i18n";
import { useAdminLang } from "./AdminLang";
import Avatar, { nameFieldOf } from "./Avatar";
import { IconChat, IconClose, IconMail, IconMailOpen, IconPhone, IconTrash } from "./Icons";

type Sub = Submission & { form_slug: string };
type Col = { key: string; label: string; tel: boolean };

function colsFor(forms: FormDef[], subs: Sub[], formId: number | null, lang: AdminLang): Col[] {
  const cols: Col[] = [];
  const add = (key: string, label: string, tel: boolean) => !cols.some((c) => c.key === key) && cols.push({ key, label, tel });
  for (const f of forms.filter((x) => !formId || x.id === formId)) for (const fl of f.fields) add(fl.name, pickL(fl.label, fl.name, lang), fl.type === "tel");
  for (const s of subs) for (const k of Object.keys(s.data)) add(k, k, false);
  return cols;
}

function Phone({ v }: { v: string }) {
  const { t } = useAdminLang();
  const wa = waNumber(v);
  return (
    <span className="phone-cell">
      <a className="phone-num" href={`tel:${v.replace(/[^\d+]/g, "")}`} onClick={(e) => e.stopPropagation()}>{v}</a>
      <span className="qlinks">
        <a className="btn btn-sm btn-call" href={`tel:${v.replace(/[^\d+]/g, "")}`} onClick={(e) => e.stopPropagation()}><IconPhone />{t("subs.call")}</a>
        {wa && <a className="btn btn-sm btn-wa" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}><IconChat />WhatsApp</a>}
      </span>
    </span>
  );
}

export default function SubmissionsView({ forms, formId, submissions, total, limit }: { forms: FormDef[]; formId: number | null; submissions: Sub[]; total: number; limit: number }) {
  const { lang, t } = useAdminLang();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [readOverride, setRead] = useState<Record<number, boolean>>({});
  const [openId, setOpenId] = useState<number | null>(null);
  const [err, setErr] = useState("");
  const isRead = (s: Sub) => readOverride[s.id] ?? s.is_read;
  const cols = colsFor(forms, submissions, formId, lang);
  const formOf = (s: Sub) => forms.find((f) => f.id === s.form_id);
  const open = submissions.find((s) => s.id === openId) ?? null;

  function mark(s: Sub, read: boolean) {
    setRead((r) => ({ ...r, [s.id]: read }));
    start(async () => {
      const r = await markSubmissionAction(s.id, read);
      if (!r.ok) setErr(r.error);
      router.refresh();
    });
  }
  function openSub(s: Sub) {
    setOpenId(s.id);
    if (!isRead(s)) mark(s, true);
  }
  function del(s: Sub) {
    if (!confirm(t("subs.confirmDelete"))) return;
    setOpenId(null);
    start(async () => {
      const r = await deleteSubmissionAction(s.id);
      if (!r.ok) setErr(r.error);
      router.refresh();
    });
  }
  const cellVal = (s: Sub, c: Col) => {
    const v = s.data[c.key] ?? "";
    return v && c.tel ? <Phone v={v} /> : v || "—";
  };
  // in the table, the customer's name gets a coloured initial circle
  const tableVal = (s: Sub, c: Col) => {
    const v = s.data[c.key] ?? "";
    if (v && c.key === nameFieldOf(formOf(s)?.fields)) return <span className="who"><Avatar name={v} /><span>{v}</span></span>;
    return cellVal(s, c);
  };

  return (
    <>
      <div className="toolbar">
        <label className="field" style={{ margin: 0, minWidth: 200 }}>
          <select aria-label={t("subs.filter")} value={formId ?? ""} onChange={(e) => router.push(e.target.value ? `/admin/submissions?form=${e.target.value}` : "/admin/submissions")}>
            <option value="">{t("subs.allForms")}</option>
            {forms.map((f) => <option key={f.id} value={f.id}>{pickL(f.title, f.slug, lang)}</option>)}
          </select>
        </label>
        <span className="muted small">{t("subs.count", { n: total })}{total > limit ? t("subs.showing", { limit }) : ""}</span>
      </div>
      {err && <p className="notice notice-error" role="alert">{err}</p>}
      {submissions.length === 0 ? (
        <div className="card empty">{t("common.noSubs")}</div>
      ) : (
        <div className="table-wrap" style={{ opacity: pending ? 0.8 : 1 }}>
          <table className="stack">
            <thead>
              <tr>
                <th>{t("col.date")}</th>
                {!formId && <th>{t("col.form")}</th>}
                {cols.map((c) => <th key={c.key}>{c.label}</th>)}
                <th>{t("col.status")}</th>
              </tr>
            </thead>
            <tbody>
              {submissions.map((s) => (
                <tr key={s.id} className={"clickable" + (isRead(s) ? "" : " unread")} onClick={() => openSub(s)}>
                  <td data-label={t("col.date")} style={{ whiteSpace: "nowrap" }}>{fmtDhaka(s.created_at, lang)}</td>
                  {!formId && <td data-label={t("col.form")}><code className="k">{s.form_slug}</code></td>}
                  {cols.map((c) => (
                    <td key={c.key} data-label={c.label}><div className="cell">{tableVal(s, c)}</div></td>
                  ))}
                  <td data-label={t("col.status")}>
                    <span className={"badge " + (isRead(s) ? "badge-off" : "badge-primary")}>{isRead(s) ? t("status.read") : t("status.new")}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {open && (
        <div className="modal-back" onClick={() => setOpenId(null)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <h2>{t("subs.title", { id: open.id })}</h2>
                <p className="muted small">{open.form_slug} · {fmtDhaka(open.created_at, lang)} {t("subs.dhaka")}</p>
              </div>
              <button type="button" className="btn btn-sm btn-icon" onClick={() => setOpenId(null)} aria-label={t("common.close")}><IconClose /></button>
            </div>
            <dl className="kv">
              {cols.filter((c) => formOf(open)?.fields.some((f) => f.name === c.key) || c.key in open.data).map((c) => (
                <div key={c.key} style={{ display: "contents" }}>
                  <dt>{c.label}</dt>
                  <dd lang="bn">{cellVal(open, c)}</dd>
                </div>
              ))}
            </dl>
            <div className="modal-foot">
              <button type="button" className="btn" onClick={() => mark(open, !isRead(open))}>{isRead(open) ? <IconMail /> : <IconMailOpen />}{isRead(open) ? t("subs.markUnread") : t("subs.markRead")}</button>
              <button type="button" className="btn btn-danger" onClick={() => del(open)}><IconTrash />{t("common.delete")}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
