"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { CardRow } from "@/lib/types";
import type { FieldSpec, SectionSpec } from "@/lib/sections";
import { createCardAction, deleteCardAction, updateCardAction } from "@/lib/admin/actions";
import { unzipLines, zipLines } from "@/lib/admin/common";
import ImageField from "./ImageField";
import { useAdminLang } from "./AdminLang";
import { IconArrowLeft, IconCheck, IconPlus, IconSave, IconTrash } from "./Icons";
import { fieldText, helpText } from "@/lib/admin/i18n";

type V = { bn: string; en: string } | string;

function initial(spec: SectionSpec, data: Record<string, unknown>): Record<string, V> {
  const out: Record<string, V> = {};
  for (const f of spec.fields) {
    const v = data[f.name];
    if (f.kind === "l-text" || f.kind === "l-textarea") {
      const o = (v ?? {}) as { bn?: string; en?: string };
      out[f.name] = { bn: o.bn ?? "", en: o.en ?? "" };
    } else if (f.kind === "l-list") out[f.name] = unzipLines(v);
    else if (f.kind === "color") out[f.name] = typeof v === "string" && v ? v : "#000000";
    else out[f.name] = v == null ? (f.kind === "number" ? "" : "") : String(v);
  }
  return out;
}

export default function CardEditor({ spec, card }: { spec: SectionSpec; card: CardRow | null }) {
  const { lang, t } = useAdminLang();
  const label = (f: FieldSpec) => fieldText(f.label, lang);
  const router = useRouter();
  const [vals, setVals] = useState(() => initial(spec, card?.data ?? {}));
  const [image, setImage] = useState(card?.image ?? "");
  const [visible, setVisible] = useState(card?.visible ?? true);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const back = `/admin/cards/${spec.key}`;

  const setL = (name: string, l: "bn" | "en", x: string) => setVals((v) => ({ ...v, [name]: { ...(v[name] as { bn: string; en: string }), [l]: x } }));
  const setS = (name: string, x: string) => setVals((v) => ({ ...v, [name]: x }));

  function payload() {
    const data: Record<string, unknown> = {};
    for (const f of spec.fields) {
      const v = vals[f.name];
      if (f.kind === "l-list") data[f.name] = zipLines((v as { bn: string }).bn, (v as { en: string }).en);
      else if (f.kind === "number") data[f.name] = typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
      else data[f.name] = v;
    }
    return { data, image: spec.hasImage ? image.trim() || null : card?.image ?? null, visible };
  }

  function save(thenBack: boolean) {
    setMsg(null);
    const p = payload();
    for (const f of spec.fields) if (f.kind === "number" && !Number.isFinite(p.data[f.name] as number)) return setMsg({ ok: false, text: t("cards.enterNumber", { field: label(f) }) });
    start(async () => {
      const r = card ? await updateCardAction(card.id, p) : await createCardAction(spec.key, p);
      if (!r.ok) return setMsg({ ok: false, text: r.error });
      if (!card) return router.replace(`${back}/${r.id}`);
      if (thenBack) return router.push(back);
      setMsg({ ok: true, text: t("common.saved") });
      router.refresh();
    });
  }

  function remove() {
    if (!card || !confirm(t("cards.confirmDelete"))) return;
    start(async () => {
      const r = await deleteCardAction(card.id);
      if (!r.ok) return setMsg({ ok: false, text: r.error });
      router.push(back);
    });
  }

  function renderField(f: FieldSpec) {
    const v = vals[f.name];
    switch (f.kind) {
      case "l-text":
      case "l-textarea":
      case "l-list": {
        const lv = v as { bn: string; en: string };
        const multi = f.kind !== "l-text";
        return (
          <div className="fieldset" key={f.name}>
            <div className="field-label" style={{ marginBottom: 6 }}>{label(f)}</div>
            <div className="pair">
              {(["bn", "en"] as const).map((l) => (
                <label className="field" key={l}>
                  <span className="lang-tag">{l === "bn" ? "বাংলা" : "English"}</span>
                  {multi ? (
                    <textarea lang={l} rows={f.kind === "l-list" ? 5 : 3} value={lv[l]} onChange={(e) => setL(f.name, l, e.target.value)} />
                  ) : (
                    <input type="text" lang={l} value={lv[l]} onChange={(e) => setL(f.name, l, e.target.value)} />
                  )}
                </label>
              ))}
            </div>
            {f.kind === "l-list" && <span className="help">{t("cards.listHelp")}</span>}
          </div>
        );
      }
      case "text":
        return (
          <label className="field" key={f.name}>
            <span>{label(f)}</span>
            <input type="text" value={v as string} onChange={(e) => setS(f.name, e.target.value)} />
            {f.help && <span className="help">{helpText(f.help, lang)}</span>}
          </label>
        );
      case "number":
        return (
          <label className="field" key={f.name} style={{ maxWidth: 260 }}>
            <span>{label(f)}</span>
            <input type="number" inputMode="decimal" step={f.step ?? 1} value={v as string} onChange={(e) => setS(f.name, e.target.value)} />
          </label>
        );
      case "color": {
        const hex = v as string;
        return (
          <div className="field" key={f.name}>
            <span className="field-label">{label(f)}</span>
            <div className="color-row">
              <input type="color" value={/^#[0-9a-f]{6}$/i.test(hex) ? hex : "#000000"} onChange={(e) => setS(f.name, e.target.value)} aria-label={label(f)} />
              <input type="text" value={hex} onChange={(e) => setS(f.name, e.target.value)} placeholder="#E11D48" maxLength={7} />
            </div>
          </div>
        );
      }
    }
  }

  return (
    <>
      <div className="card">
        {spec.hasImage && (
          <div className="fieldset">
            <div className="field-label" style={{ marginBottom: 6 }}>{t("cards.image")}</div>
            <ImageField value={image} onChange={setImage} />
          </div>
        )}
        {spec.fields.map(renderField)}
        <label className="check">
          <input type="checkbox" checked={visible} onChange={(e) => setVisible(e.target.checked)} /> {t("cards.visibleOnSite")}
        </label>
      </div>
      <div className="savebar">
        <div className="grow" role="status">
          {msg && <span className={msg.ok ? "notice notice-ok" : "notice notice-error"}>{msg.text}</span>}
        </div>
        {card && <button type="button" className="btn btn-danger" onClick={remove} disabled={pending}><IconTrash />{t("common.delete")}</button>}
        <Link className="btn" href={back}><IconArrowLeft />{t("common.cancel")}</Link>
        {card && <button type="button" className="btn" disabled={pending} onClick={() => save(false)}><IconSave />{t("common.save")}</button>}
        <button type="button" className="btn btn-primary" disabled={pending} onClick={() => save(true)}>
          {card ? <IconCheck /> : <IconPlus />}
          {pending ? t("common.saving") : card ? t("cards.saveBack") : t("cards.create")}
        </button>
      </div>
    </>
  );
}
