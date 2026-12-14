"use client";
import { useRef, useState, useTransition } from "react";
import { changePasswordAction } from "@/lib/admin/account-actions";
import { useAdminLang } from "./AdminLang";
import { IconKey } from "./Icons";

export default function PasswordForm({ minLength }: { minLength: number }) {
  const { t } = useAdminLang();
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const input = { current: f.get("current"), next: f.get("next"), confirm: f.get("confirm") };
    if (input.next !== input.confirm) {
      setMsg({ ok: false, text: t("pw.mismatch") });
      return;
    }
    setMsg(null);
    start(async () => {
      const res = await changePasswordAction(input);
      if (res.ok) {
        formRef.current?.reset();
        setMsg({ ok: true, text: res.message || t("pw.changed") });
      } else {
        setMsg({ ok: false, text: res.error });
      }
    });
  }

  return (
    <form ref={formRef} className="card password-card" onSubmit={submit}>
      <h2>{t("pw.title")}</h2>
      <label className="field">
        <span>{t("pw.current")}</span>
        <input name="current" type="password" autoComplete="current-password" required />
      </label>
      <label className="field">
        <span>{t("pw.new")}</span>
        <input name="next" type="password" autoComplete="new-password" minLength={minLength} required />
        <small className="muted">{t("pw.min", { n: minLength })}</small>
      </label>
      <label className="field">
        <span>{t("pw.confirm")}</span>
        <input name="confirm" type="password" autoComplete="new-password" minLength={minLength} required />
      </label>
      {msg && (
        <p className={msg.ok ? "notice notice-ok" : "notice notice-error"} role={msg.ok ? "status" : "alert"}>
          {msg.text}
        </p>
      )}
      <button className="btn btn-primary" disabled={pending}>
        <IconKey />
        {pending ? t("common.saving") : t("pw.submit")}
      </button>
    </form>
  );
}
