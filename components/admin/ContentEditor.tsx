"use client";
import { useMemo, useState, useTransition } from "react";
import type { ContentRow } from "@/lib/types";
import { saveContentAction } from "@/lib/admin/actions";
import { contentLabel, groupName } from "@/lib/admin/i18n";
import ImageField from "./ImageField";
import { useAdminLang } from "./AdminLang";
import { IconCollapseAll, IconExpandAll, IconSave } from "./Icons";

type Val = { bn: string; en: string };
const single = (t: ContentRow["type"]) => t === "plain" || t === "url" || t === "image";

export default function ContentEditor({ rows }: { rows: ContentRow[] }) {
  const { lang, t, n } = useAdminLang();
  const [saved, setSaved] = useState<Record<string, Val>>(() => Object.fromEntries(rows.map((r) => [r.key, { bn: r.bn, en: r.en }])));
  const [vals, setVals] = useState<Record<string, Val>>(saved);
  const [q, setQ] = useState("");
  const [closed, setClosed] = useState<Record<string, boolean>>({});
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();

  const groups = useMemo(() => {
    const m = new Map<string, ContentRow[]>();
    for (const r of rows) m.set(r.group, [...(m.get(r.group) ?? []), r]);
    return [...m.entries()];
  }, [rows]);

  const dirtyKeys = rows.filter((r) => vals[r.key].bn !== saved[r.key].bn || (!single(r.type) && vals[r.key].en !== saved[r.key].en)).map((r) => r.key);
  const needle = q.trim().toLowerCase();
  // search matches the key, both label languages and both values
  const match = (r: ContentRow) =>
    !needle || [r.key, r.label, contentLabel(r.key, r.label, "bn"), vals[r.key].bn, vals[r.key].en].some((s) => s.toLowerCase().includes(needle));

  function set(r: ContentRow, patch: Partial<Val>) {
    setVals((v) => {
      const nv = { ...v[r.key], ...patch };
      if (single(r.type)) nv.en = nv.bn;
      return { ...v, [r.key]: nv };
    });
  }

  function save(keys: string[]) {
    if (!keys.length) return setMsg({ ok: true, text: t("content.nothing") });
    start(async () => {
      const res = await saveContentAction(keys.map((k) => ({ key: k, ...vals[k] })));
      if (res.ok) {
        setSaved((s) => ({ ...s, ...Object.fromEntries(keys.map((k) => [k, vals[k]])) }));
        setMsg({ ok: true, text: res.message || t("common.saved") });
      } else setMsg({ ok: false, text: res.error });
    });
  }

  if (!rows.length) return <div className="card empty">{t("content.empty")}</div>;

  return (
    <>
      <div className="toolbar">
        <input type="search" placeholder={t("content.search")} value={q} onChange={(e) => setQ(e.target.value)} />
        <button type="button" className="btn btn-sm" onClick={() => setClosed(Object.fromEntries(groups.map(([g]) => [g, true])))}><IconCollapseAll />{t("content.collapseAll")}</button>
        <button type="button" className="btn btn-sm" onClick={() => setClosed({})}><IconExpandAll />{t("content.expandAll")}</button>
      </div>

      {groups.map(([g, list]) => {
        const shown = list.filter(match);
        if (!shown.length) return null;
        const open = needle ? true : !closed[g];
        const gDirty = list.filter((r) => dirtyKeys.includes(r.key)).map((r) => r.key);
        return (
          <section className="group" key={g}>
            <button type="button" className={"group-head" + (open ? " open" : "")} onClick={() => setClosed((c) => ({ ...c, [g]: open }))} aria-expanded={open}>
              <span className="chev">▸</span>
              <h2>{groupName(g, lang)}</h2>
              {gDirty.length > 0 && <span className="badge badge-primary">{t("content.edited", { n: gDirty.length })}</span>}
              <span className="badge">{n(shown.length)}</span>
            </button>
            {open && (
              <div className="group-body">
                {shown.map((r) => {
                  const v = vals[r.key];
                  const multi = r.type === "textarea" || r.type === "html";
                  return (
                    <div key={r.key} className={"crow" + (dirtyKeys.includes(r.key) ? " dirty" : "")}>
                      <div className="crow-head">
                        <b>{contentLabel(r.key, r.label, lang)}</b>
                        <code>{r.key}</code>
                        {r.type === "html" && <span className="badge">HTML</span>}
                      </div>
                      {r.type === "image" ? (
                        <ImageField value={v.bn} onChange={(x) => set(r, { bn: x })} />
                      ) : single(r.type) ? (
                        <input type="text" value={v.bn} onChange={(e) => set(r, { bn: e.target.value })} placeholder={r.type === "url" ? t("content.urlPh") : ""} />
                      ) : (
                        <div className="pair">
                          {(["bn", "en"] as const).map((l) => (
                            <label className="field" key={l}>
                              <span className="lang-tag">{l === "bn" ? "বাংলা" : "English"}</span>
                              {multi ? (
                                <textarea lang={l} rows={r.type === "html" ? 4 : 3} value={v[l]} onChange={(e) => set(r, { [l]: e.target.value })} />
                              ) : (
                                <input type="text" lang={l} value={v[l]} onChange={(e) => set(r, { [l]: e.target.value })} />
                              )}
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <div className="group-foot">
                  <button type="button" className="btn btn-blue btn-sm" disabled={pending || !gDirty.length} onClick={() => save(gDirty)}>
                    <IconSave />
                    {t("content.saveGroup")}
                  </button>
                </div>
              </div>
            )}
          </section>
        );
      })}

      <div className="savebar">
        <div className="grow" role="status">
          {msg ? (
            <span className={msg.ok ? "notice notice-ok" : "notice notice-error"}>{msg.text}</span>
          ) : dirtyKeys.length ? (
            t("content.unsaved", { n: dirtyKeys.length })
          ) : (
            t("content.allSaved")
          )}
        </div>
        <button type="button" className="btn btn-primary" disabled={pending || !dirtyKeys.length} onClick={() => save(dirtyKeys)}>
          <IconSave />
          {pending ? t("common.saving") : dirtyKeys.length ? t("content.saveAllN", { n: dirtyKeys.length }) : t("content.saveAll")}
        </button>
      </div>
    </>
  );
}
