"use client";
import { createContext, useContext, useMemo, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ADMIN_LANG_COOKIE, makeT, num, type AdminLang, type T } from "@/lib/admin/i18n";

type Ctx = { lang: AdminLang; t: T; n: (v: number | string) => string };
const LangCtx = createContext<Ctx | null>(null);

/** The language comes from the cookie, read on the server, so the first render is already translated. */
export function AdminLangProvider({ lang, children }: { lang: AdminLang; children: React.ReactNode }) {
  const value = useMemo<Ctx>(() => ({ lang, t: makeT(lang), n: (v) => num(lang, v) }), [lang]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export function useAdminLang(): Ctx {
  const c = useContext(LangCtx);
  if (!c) throw new Error("useAdminLang outside AdminLangProvider");
  return c;
}

/** বাংলা / English switch: saves the choice in a cookie and re-renders the page from the server. */
export function LangSwitch({ className = "" }: { className?: string }) {
  const { lang, t } = useAdminLang();
  const router = useRouter();
  const [pending, start] = useTransition();

  function choose(l: AdminLang) {
    if (l === lang) return;
    document.cookie = `${ADMIN_LANG_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`;
    start(() => router.refresh());
  }

  return (
    <div className={"admin-lang " + className} role="group" aria-label={t("lang.label")} aria-busy={pending}>
      <button type="button" lang="bn" className={lang === "bn" ? "on" : ""} aria-pressed={lang === "bn"} onClick={() => choose("bn")}>
        বাংলা
      </button>
      <button type="button" lang="en" className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => choose("en")}>
        English
      </button>
    </div>
  );
}
