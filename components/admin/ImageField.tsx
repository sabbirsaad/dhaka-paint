"use client";
import { useRef, useState } from "react";
import { mediaSrc } from "@/lib/admin/common";
import { useAdminLang } from "./AdminLang";
import { IconTrash, IconUpload } from "./Icons";

export default function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { t } = useAdminLang();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  async function upload(file: File) {
    setBusy(true);
    setErr("");
    try {
      const fd = new FormData();
      fd.set("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(j.error || t("img.failed"));
      onChange(j.url);
    } catch (e) {
      setErr(e instanceof Error ? e.message : t("img.failed"));
    }
    setBusy(false);
    if (input.current) input.current.value = "";
  }

  return (
    <div className="imgfield">
      {value ? <img className="thumb-lg" src={mediaSrc(value)} alt={t("common.preview")} /> : <div className="ph">{t("img.none")}</div>}
      <div className="ctrl">
        <input type="text" value={value} placeholder={t("img.pathPh")} onChange={(e) => onChange(e.target.value)} />
        <div className="actions">
          <input ref={input} type="file" accept="image/jpeg,image/png,image/gif,image/webp,image/avif,image/x-icon,image/vnd.microsoft.icon,.ico" hidden onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          <button type="button" className="btn btn-sm" disabled={busy} onClick={() => input.current?.click()}>
            <IconUpload />
            {busy ? t("img.uploading") : t("img.upload")}
          </button>
          {value && (
            <button type="button" className="btn btn-sm btn-danger" onClick={() => onChange("")}>
              <IconTrash />
              {t("common.remove")}
            </button>
          )}
        </div>
        {err && <p className="notice notice-error">{err}</p>}
        <span className="help">{t("img.help")}</span>
      </div>
    </div>
  );
}
