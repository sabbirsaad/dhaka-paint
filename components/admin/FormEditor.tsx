"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { FormDef, FormField, FormFieldType, L } from "@/lib/types";
import { deleteFormAction, saveFormAction } from "@/lib/admin/actions";
import { useAdminLang } from "./AdminLang";
import { IconArrowDown, IconArrowLeft, IconArrowUp, IconCheck, IconClose, IconPlus, IconTrash } from "./Icons";
import type { UIKey } from "@/lib/admin/i18n";

const TYPES: FormFieldType[] = ["text", "tel", "email", "number", "date", "select", "textarea"];
const blank = (): L => ({ bn: "", en: "" });
const LKEYS = ["title", "description", "submit_label", "success_title", "success_message"] as const;
const LLABEL: Record<(typeof LKEYS)[number], UIKey> = {
  title: "forms.f.title",
  description: "forms.f.description",
  submit_label: "forms.f.submit_label",
  success_title: "forms.f.success_title",
  success_message: "forms.f.success_message",
};

function move<T>(arr: T[], i: number, d: number): T[] {
  const j = i + d;
  if (j < 0 || j >= arr.length) return arr;
  const a = [...arr];
  [a[i], a[j]] = [a[j], a[i]];
  return a;
}

function LPair({ label, value, onChange, area }: { label: string; value: L; onChange: (v: L) => void; area?: boolean }) {
  return (
    <div className="fieldset">
      <div className="field-label" style={{ marginBottom: 6 }}>{label}</div>
      <div className="pair">
        {(["bn", "en"] as const).map((l) => (
          <label className="field" key={l}>
            <span className="lang-tag">{l === "bn" ? "বাংলা" : "English"}</span>
            {area ? (
              <textarea lang={l} rows={2} value={value[l]} onChange={(e) => onChange({ ...value, [l]: e.target.value })} />
            ) : (
              <input type="text" lang={l} value={value[l]} onChange={(e) => onChange({ ...value, [l]: e.target.value })} />
            )}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function FormEditor({ form, submissionCount }: { form: FormDef | null; submissionCount: number }) {
  const { lang: uiLang, t } = useAdminLang();
  const router = useRouter();
  const [slug, setSlug] = useState(form?.slug ?? "");
  const [active, setActive] = useState(form?.active ?? true);
  const [meta, setMeta] = useState<Record<(typeof LKEYS)[number], L>>({
    title: form?.title ?? blank(),
    description: form?.description ?? blank(),
    submit_label: form?.submit_label ?? { bn: "জমা দিন", en: "Submit" },
    success_title: form?.success_title ?? blank(),
    success_message: form?.success_message ?? blank(),
  });
  const [fields, setFields] = useState<FormField[]>(form?.fields ?? []);
  const [lang, setLang] = useState<"bn" | "en">(uiLang);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const upd = (i: number, patch: Partial<FormField>) => setFields((fs) => fs.map((f, k) => (k === i ? { ...f, ...patch } : f)));
  const addField = () => {
    let n = fields.length + 1;
    while (fields.some((f) => f.name === `field_${n}`)) n++;
    setFields([...fields, { name: `field_${n}`, label: blank(), placeholder: blank(), type: "text", required: false }]);
  };
  const names = fields.map((f) => f.name);
  const dup = (n: string) => names.filter((x) => x === n).length > 1;
  const badName = (n: string) => !/^[a-z0-9_]+$/.test(n) || dup(n);

  function save() {
    setMsg(null);
    if (fields.some((f) => badName(f.name))) return setMsg({ ok: false, text: t("forms.fixNames") });
    start(async () => {
      const r = await saveFormAction(form?.id ?? null, { slug, active, ...meta, fields });
      if (!r.ok) return setMsg({ ok: false, text: r.error });
      if (!form) return router.replace(`/admin/forms/${r.id}`);
      setMsg({ ok: true, text: t("common.saved") });
      router.refresh();
    });
  }

  function remove() {
    if (!form) return;
    if (!confirm(t("forms.confirmDelete", { n: submissionCount }))) return;
    start(async () => {
      const r = await deleteFormAction(form.id);
      if (!r.ok) return setMsg({ ok: false, text: r.error });
      router.push("/admin/forms");
    });
  }

  return (
    <>
      {(slug === "booking" || form?.slug === "booking") && (
        <p className="notice notice-warn" style={{ marginBottom: 14 }}>
          {t("forms.bookingWarnA")}
          <b>booking</b>
          {t("forms.bookingWarnB")}
        </p>
      )}
      <div className="builder">
        <div>
          <div className="card">
            <h2 style={{ marginBottom: 12 }}>{t("forms.settings")}</h2>
            <div className="pair" style={{ marginBottom: 14 }}>
              <label className="field">
                <span>{t("col.slug")}</span>
                <input type="text" value={slug} onChange={(e) => setSlug(e.target.value.toLowerCase())} placeholder="booking" />
                <span className="help">{t("forms.slugHelp")}</span>
              </label>
              <div className="field">
                <span className="field-label">{t("col.status")}</span>
                <label className="check">
                  <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> {t("forms.activeCheck")}
                </label>
              </div>
            </div>
            {LKEYS.map((k) => (
              <LPair key={k} label={t(LLABEL[k])} value={meta[k]} area={k === "description" || k === "success_message"} onChange={(v) => setMeta((m) => ({ ...m, [k]: v }))} />
            ))}
          </div>

          <div className="card">
            <div className="section-title" style={{ margin: "0 0 12px" }}>
              <h2>{t("forms.fieldsCount", { n: fields.length })}</h2>
              <button type="button" className="btn btn-sm btn-blue" onClick={addField}><IconPlus />{t("forms.addField")}</button>
            </div>
            {fields.length === 0 && <p className="muted">{t("forms.noFields")}</p>}
            {fields.map((f, i) => (
              <div className="fcard" key={i}>
                <div className="fcard-head">
                  <b>{(uiLang === "bn" ? f.label.bn || f.label.en : f.label.en || f.label.bn) || f.name}</b>
                  <span className="badge">{t(`ftype.${f.type}`)}</span>
                  {f.required && <span className="badge badge-primary">{t("forms.requiredBadge")}</span>}
                  <button type="button" className="btn btn-sm btn-icon" disabled={i === 0} onClick={() => setFields(move(fields, i, -1))} aria-label={t("common.moveUp")}><IconArrowUp /></button>
                  <button type="button" className="btn btn-sm btn-icon" disabled={i === fields.length - 1} onClick={() => setFields(move(fields, i, 1))} aria-label={t("common.moveDown")}><IconArrowDown /></button>
                  <button type="button" className="btn btn-sm btn-danger" onClick={() => confirm(t("forms.removeField", { name: f.name })) && setFields(fields.filter((_, k) => k !== i))}><IconTrash />{t("common.remove")}</button>
                </div>
                <div className="fcard-body">
                  <div className="grid3" style={{ marginBottom: 12 }}>
                    <label className="field">
                      <span>{t("forms.nameKey")}</span>
                      <input type="text" value={f.name} onChange={(e) => upd(i, { name: e.target.value })} style={badName(f.name) ? { borderColor: "var(--err)" } : undefined} />
                      {badName(f.name) && <span className="help" style={{ color: "var(--err)" }}>{t("forms.nameRule")}</span>}
                    </label>
                    <label className="field">
                      <span>{t("forms.type")}</span>
                      <select
                        value={f.type}
                        onChange={(e) => {
                          const type = e.target.value as FormFieldType;
                          upd(i, { type, options: type === "select" ? f.options ?? [{ value: "", label: blank() }] : undefined });
                        }}
                      >
                        {TYPES.map((ty) => <option key={ty} value={ty}>{t(`ftype.${ty}`)}</option>)}
                      </select>
                    </label>
                    <label className="check" style={{ paddingBottom: 9 }}>
                      <input type="checkbox" checked={f.required} onChange={(e) => upd(i, { required: e.target.checked })} /> {t("forms.required")}
                    </label>
                  </div>
                  <LPair label={t("forms.label")} value={f.label} onChange={(v) => upd(i, { label: v })} />
                  <LPair label={t("forms.placeholder")} value={f.placeholder} onChange={(v) => upd(i, { placeholder: v })} />
                  {f.type === "select" && (
                    <div>
                      <div className="field-label" style={{ marginBottom: 6 }}>{t("forms.options")}</div>
                      {(f.options ?? []).map((o, k) => {
                        const setO = (patch: Partial<typeof o>) => upd(i, { options: (f.options ?? []).map((x, n) => (n === k ? { ...x, ...patch } : x)) });
                        return (
                          <div className="opt-row" key={k}>
                            <input type="text" placeholder={t("forms.optValue")} value={o.value} onChange={(e) => setO({ value: e.target.value })} />
                            <input type="text" lang="bn" placeholder={t("forms.optBn")} value={o.label.bn} onChange={(e) => setO({ label: { ...o.label, bn: e.target.value } })} />
                            <input type="text" placeholder={t("forms.optEn")} value={o.label.en} onChange={(e) => setO({ label: { ...o.label, en: e.target.value } })} />
                            <div className="btns">
                              <button type="button" className="btn btn-sm btn-icon" disabled={k === 0} onClick={() => upd(i, { options: move(f.options ?? [], k, -1) })} aria-label={t("forms.optUp")}><IconArrowUp /></button>
                              <button type="button" className="btn btn-sm btn-icon" disabled={k === (f.options?.length ?? 0) - 1} onClick={() => upd(i, { options: move(f.options ?? [], k, 1) })} aria-label={t("forms.optDown")}><IconArrowDown /></button>
                              <button type="button" className="btn btn-sm btn-icon btn-danger" onClick={() => upd(i, { options: (f.options ?? []).filter((_, n) => n !== k) })} aria-label={t("forms.optRemove")}><IconClose /></button>
                            </div>
                          </div>
                        );
                      })}
                      <button type="button" className="btn btn-sm" onClick={() => upd(i, { options: [...(f.options ?? []), { value: "", label: blank() }] })}><IconPlus />{t("forms.addOption")}</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside className="preview card">
          <div className="section-title" style={{ margin: "0 0 10px" }}>
            <h2>{t("common.preview")}</h2>
            <div className="seg">
              <button type="button" className={lang === "bn" ? "on" : ""} onClick={() => setLang("bn")}>বাংলা</button>
              <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>EN</button>
            </div>
          </div>
          <div className="preview-box" lang={lang}>
            <h3>{meta.title[lang]}</h3>
            <p className="muted small">{meta.description[lang]}</p>
            {fields.map((f, i) => (
              <div className="pf" key={i}>
                <label>{f.label[lang] || f.name}{f.required && <em> *</em>}</label>
                <div className={"fake" + (f.type === "textarea" ? " ta" : "") + (f.type === "select" ? " sel" : "")}>
                  {f.type === "select" ? f.options?.[0]?.label[lang] || f.placeholder[lang] || t("forms.selectPh") : f.placeholder[lang] || (f.type === "date" ? "dd/mm/yyyy" : "")}
                </div>
              </div>
            ))}
            <div className="pbtn">{meta.submit_label[lang]}</div>
          </div>
        </aside>
      </div>

      <div className="savebar">
        <div className="grow" role="status">
          {msg && <span className={msg.ok ? "notice notice-ok" : "notice notice-error"}>{msg.text}</span>}
        </div>
        {form && <button type="button" className="btn btn-danger" onClick={remove} disabled={pending}><IconTrash />{t("forms.deleteForm")}</button>}
        <Link className="btn" href="/admin/forms"><IconArrowLeft />{t("common.back")}</Link>
        <button type="button" className="btn btn-primary" onClick={save} disabled={pending}>{form ? <IconCheck /> : <IconPlus />}{pending ? t("common.saving") : form ? t("forms.save") : t("forms.create")}</button>
      </div>
    </>
  );
}
