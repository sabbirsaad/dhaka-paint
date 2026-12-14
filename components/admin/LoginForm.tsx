"use client";
import { useState } from "react";
import { LangSwitch, useAdminLang } from "./AdminLang";

const SWATCHES = ["#e11d48", "#f59e0b", "#10b981", "#0ea5e9", "#6366f1", "#f8fafc"];

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c1.5-4 4.5-6 8-6s6.5 2 8 6" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

function EyeIcon({ off }: { off: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
      {off && <path d="M4 4l16 16" />}
    </svg>
  );
}

export default function LoginForm({ next, brand }: { next: string; brand: { name: string; logo: string } }) {
  const { t } = useAdminLang();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [showPw, setShowPw] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: f.get("username"), password: f.get("password") }),
      });
      if (res.ok) {
        window.location.assign(next);
        return;
      }
      setError((await res.json().catch(() => null))?.error || t("login.failed"));
    } catch {
      setError(t("login.network"));
    }
    setBusy(false);
  }

  return (
    <div className="login-shell">
      <aside className="login-art" aria-hidden="true">
        <span className="login-blob b1" />
        <span className="login-blob b2" />
        <span className="login-blob b3" />
        <div className="login-art-brand">
          <img className="brand-logo" src={brand.logo} alt="" />
          <strong>{brand.name}</strong>
        </div>
        <div className="login-art-copy">
          <h2>{t("login.panelTitle")}</h2>
          <p>{t("login.panelText")}</p>
          <div className="login-swatches">
            {SWATCHES.map((c) => (
              <span key={c} style={{ background: c }} />
            ))}
          </div>
        </div>
      </aside>

      <form className="login-form" onSubmit={submit}>
        <div className="login-top">
          <div className="login-mini-brand">
            <img className="brand-logo" src={brand.logo} alt={`${brand.name} logo`} />
            <strong>{brand.name}</strong>
          </div>
          <LangSwitch className="login-lang" />
        </div>

        <div className="login-head">
          <span className="login-eyebrow">{t("login.subtitle")}</span>
          <h1>{t("login.welcome")}</h1>
          <p>{t("login.hint")}</p>
        </div>

        <label className="login-field">
          <span>{t("login.username")}</span>
          <div className="login-input">
            <UserIcon />
            <input name="username" autoComplete="username" required autoFocus />
          </div>
        </label>

        <label className="login-field">
          <span>{t("login.password")}</span>
          <div className="login-input">
            <LockIcon />
            <input name="password" type={showPw ? "text" : "password"} autoComplete="current-password" required />
            <button
              type="button"
              className="login-eye"
              onClick={() => setShowPw((v) => !v)}
              aria-label={showPw ? t("login.hidePassword") : t("login.showPassword")}
              aria-pressed={showPw}
            >
              <EyeIcon off={showPw} />
            </button>
          </div>
        </label>

        {error && <p className="notice notice-error login-error" role="alert">{error}</p>}

        <button className="login-submit" disabled={busy}>
          {busy && <span className="login-spinner" aria-hidden="true" />}
          {busy ? t("login.signingIn") : t("login.signIn")}
        </button>
      </form>
    </div>
  );
}
