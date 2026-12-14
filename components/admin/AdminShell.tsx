"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LangSwitch, useAdminLang } from "./AdminLang";
import { SIDEBAR_COOKIE } from "@/lib/admin/common";
import { IconAccount, IconCards, IconChevron, IconCollapse, IconContent, IconDashboard, IconExternal, IconForms, IconInbox, IconLogout } from "./Icons";

type Props = {
  unread: number;
  sections: { key: string; title: string; count: number }[];
  brand: { name: string; logo: string };
  /** From the cookie, read on the server so the page loads in the right state. */
  initialCollapsed: boolean;
  children: React.ReactNode;
};

export default function AdminShell({ unread, sections, brand, initialCollapsed, children }: Props) {
  const { t, n } = useAdminLang();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  // Cards submenu: open by default on every page load; clicking the Cards row folds it.
  const [cardsOpen, setCardsOpen] = useState(true);
  const close = () => setOpen(false);
  const is = (href: string, exact = false) => (exact ? pathname === href : pathname === href || pathname.startsWith(href + "/"));
  const cls = (a: boolean) => "nav-link" + (a ? " active" : "");
  const inCards = is("/admin/cards");

  function toggleCollapsed() {
    const next = !collapsed;
    setCollapsed(next);
    document.cookie = `${SIDEBAR_COOKIE}=${next ? "collapsed" : "open"}; path=/; max-age=31536000; samesite=lax`;
  }

  // In the collapsed rail only icons show, so each link carries its name as a tooltip and accessible label.
  const tip = (label: string) => (collapsed ? { title: label, "aria-label": label } : {});

  const item = (href: string, label: string, icon: React.ReactNode, active: boolean, extra?: React.ReactNode) => (
    <Link href={href} className={cls(active)} onClick={close} {...tip(label)}>
      <span className="nav-main">
        {icon}
        <span className="nav-label">{label}</span>
      </span>
      {extra}
    </Link>
  );

  return (
    <div className={"shell" + (open ? " drawer-open" : "") + (collapsed ? " side-collapsed" : "")}>
      <header className="topbar">
        <button type="button" className="icon-btn" aria-label={t("shell.openMenu")} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span className="burger" />
        </button>
        <strong className="topbar-title">{t("shell.admin", { brand: brand.name })}</strong>
        {unread > 0 && (
          <Link href="/admin/submissions" className="badge badge-primary" onClick={close}>
            {t("shell.newCount", { n: unread })}
          </Link>
        )}
      </header>
      <div className="scrim" onClick={close} />
      <aside className="sidebar" aria-label={t("shell.navLabel")}>
        <div className="brand">
          <img className="brand-logo" src={brand.logo} alt={`${brand.name} logo`} />
          <div className="brand-text">
            <strong>{brand.name}</strong>
            <small>{t("shell.panel")}</small>
          </div>
        </div>
        <nav>
          {item("/admin", t("nav.dashboard"), <IconDashboard />, is("/admin", true))}
          {item("/admin/content", t("nav.content"), <IconContent />, is("/admin/content"))}
          {/* The desktop icon rail shows a plain link; the full sidebar and the phone drawer show the fold toggle. */}
          <Link href="/admin/cards" className={cls(inCards) + " rail-only"} onClick={close} {...tip(t("nav.cards"))}>
            <span className="nav-main">
              <IconCards />
              <span className="nav-label">{t("nav.cards")}</span>
            </span>
          </Link>
          <button
            type="button"
            className={cls(inCards && (pathname === "/admin/cards" || !cardsOpen)) + " nav-btn nav-toggle" + (cardsOpen ? " open" : "")}
            onClick={() => setCardsOpen((o) => !o)}
            aria-expanded={cardsOpen}
            aria-controls="nav-cards-sub"
          >
            <span className="nav-main">
              <IconCards />
              <span className="nav-label">{t("nav.cards")}</span>
            </span>
            <IconChevron size={16} />
          </button>
          <div className={"nav-sub-wrap" + (cardsOpen ? " open" : "")} id="nav-cards-sub" inert={!cardsOpen}>
            <div className="nav-sub">
              {sections.map((s) => (
                <Link key={s.key} href={`/admin/cards/${s.key}`} className={cls(is(`/admin/cards/${s.key}`))} onClick={close}>
                  <span>{s.title}</span>
                  <small>{n(s.count)}</small>
                </Link>
              ))}
            </div>
          </div>
          {item("/admin/forms", t("nav.forms"), <IconForms />, is("/admin/forms"))}
          {item(
            "/admin/submissions",
            t("nav.submissions"),
            <IconInbox />,
            is("/admin/submissions"),
            unread > 0 && <span className="badge badge-primary nav-count">{n(unread)}</span>
          )}
          {item("/admin/account", t("nav.account"), <IconAccount />, is("/admin/account"))}
        </nav>
        <div className="side-foot">
          <LangSwitch className="side-lang" />
          <a href="/" target="_blank" rel="noreferrer" className="nav-link" {...tip(t("shell.viewSite"))}>
            <span className="nav-main">
              <IconExternal />
              <span className="nav-label">{t("shell.viewSite")}</span>
            </span>
          </a>
          <form method="post" action="/api/admin/logout">
            <button type="submit" className="nav-link nav-btn" {...tip(t("shell.logout"))}>
              <span className="nav-main">
                <IconLogout />
                <span className="nav-label">{t("shell.logout")}</span>
              </span>
            </button>
          </form>
          <button
            type="button"
            className="nav-link nav-btn collapse-btn"
            onClick={toggleCollapsed}
            aria-expanded={!collapsed}
            {...tip(t("shell.expand"))}
          >
            <span className="nav-main">
              <IconCollapse />
              <span className="nav-label">{t("shell.collapse")}</span>
            </span>
          </button>
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
