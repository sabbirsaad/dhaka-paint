"use client";

import { useEffect, useState } from "react";
import { useSite, s } from "./context";
import { T } from "./T";

export function Brand({ small = false, dark = false }: { small?: boolean; dark?: boolean }) {
  const { plain } = useSite();
  const name = plain("brand_name", "Dhaka Paint");
  const idx = name.lastIndexOf(" ");
  const first = idx > 0 ? name.slice(0, idx) : name;
  const last = idx > 0 ? name.slice(idx + 1) : "";
  const logo = plain("logo", "/assets/images/logo.jpg");
  return (
    <>
      <img
        src={logo}
        alt={`${name} Logo`}
        className={small ? undefined : "brand-logo-img"}
        style={small ? { width: dark ? 48 : 44, height: dark ? 48 : 44, borderRadius: "50%", objectFit: "cover", ...(dark ? { border: "2px solid var(--primary)" } : {}) } : undefined}
      />
      <div className="brand-text">
        <span className="brand-name" style={dark ? { color: "#FFFFFF" } : undefined}>
          {first} {last && <span style={dark ? { color: "var(--primary)" } : undefined}>{last}</span>}
        </span>
        <span className="brand-tagline" style={dark ? { color: "#94A3B8" } : undefined}>
          {plain("brand_tagline", "Painting with Precision")}
        </span>
      </div>
    </>
  );
}

export const THEME_KEY = "mrcolor_theme";

function ThemeToggle() {
  const { lang } = useSite();
  // The real theme is set on <html> before hydration (see app/(site)/layout.tsx); read it after mount.
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    } catch {}
  };

  const label = dark
    ? lang === "bn" ? "লাইট মোড" : "Switch to light mode"
    : lang === "bn" ? "ডার্ক মোড" : "Switch to dark mode";

  return (
    <button className="theme-toggle" onClick={toggle} aria-label={label} title={label} aria-pressed={dark}>
      <i className={`fa-solid ${dark ? "fa-sun" : "fa-moon"}`}></i>
    </button>
  );
}

export function Header() {
  const { lang, setLang, t, plain, cards, openBooking, l } = useSite();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawer]);

  const services = cards("services");
  const wa = plain("contact_whatsapp", "8801620565801");
  const tel = plain("contact_phone", "+8801620565801");
  const waMsg = encodeURIComponent(
    t("whatsapp_header_msg", "হ্যালো Dhaka Paint! আমি একটি ফ্রি সাইট ভিজিট চাই।", "Hello Dhaka Paint! I want a free site visit inspection.")
  );
  const display = plain("contact_phone_display", "+৮৮০ ১৬২০-৫৬৫৮০১");

  const links: [string, string, string][] = [
    ["#home", "nav_home", "fa-house"],
    ["#services", "nav_services", "fa-paint-roller"],
    ["#calculator", "nav_calculator", "fa-calculator"],
    ["#process", "nav_process", "fa-list-check"],
    ["#why-us", "nav_why_us", "fa-award"],
    ["#visualizer", "nav_visualizer", "fa-palette"],
    ["#gallery", "nav_gallery", "fa-images"],
    ["#faqs", "nav_faqs", "fa-circle-question"],
  ];

  return (
    <>
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-left">
            <div className="top-info-item">
              <i className="fa-solid fa-phone-volume"></i>
              <a href={`tel:${tel}`}>
                <T k="top_helpline" />
              </a>
            </div>
            <div className="top-info-item">
              <i className="fa-solid fa-location-dot"></i>
              <T k="top_service_area" />
            </div>
          </div>
          <div className="top-bar-right">
            <div className="top-info-item">
              <i className="fa-solid fa-circle-check"></i>
              <T k="top_free_quote" />
            </div>
            <ThemeToggle />
            <div className="lang-switch">
              <button className={`lang-btn${lang === "bn" ? " active" : ""}`} onClick={() => setLang("bn")}>
                {plain("extra_lang_bn", "বাংলা")}
              </button>
              <button className={`lang-btn${lang === "en" ? " active" : ""}`} onClick={() => setLang("en")}>
                {plain("extra_lang_en", "English")}
              </button>
            </div>
          </div>
        </div>
      </div>

      <header className={`main-header${scrolled ? " scrolled" : ""}`}>
        <div className="container navbar-inner">
          <a href="#home" className="brand-logo-wrap" title="Home">
            <Brand />
          </a>

          <nav className="nav-menu">
            <a href="#home" className="nav-link active">
              <T k="nav_home" />
            </a>
            <div className="nav-item-dropdown">
              <a href="#services" className="nav-link">
                <T k="nav_services" /> <i className="fa-solid fa-chevron-down" style={{ fontSize: "0.75rem", marginLeft: 4 }}></i>
              </a>
              <div className="nav-dropdown-menu">
                {services.map((c) => (
                  <a key={c.id} href="#services" className="nav-dropdown-link">
                    <i className={s(c.data.icon) || "fa-solid fa-paint-roller"}></i>
                    <span>{l(c.data.title)}</span>
                  </a>
                ))}
              </div>
            </div>
            {links.slice(2).map(([href, key]) => (
              <a key={href} href={href} className="nav-link">
                <T k={key} />
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a href={`https://wa.me/${wa}?text=${waMsg}`} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-sm" title="WhatsApp Chat">
              <i className="fa-brands fa-whatsapp" style={{ fontSize: "1.4rem" }}></i>
            </a>
            <button className="btn btn-primary" onClick={() => openBooking()}>
              <T k="nav_book_btn" />
            </button>
            <button className="hamburger-btn" aria-label="Open Mobile Menu" onClick={() => setDrawer(true)}>
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </div>
      </header>

      <aside className={`mobile-drawer${drawer ? " active" : ""}`} aria-hidden={!drawer}>
        <div className="mobile-drawer-header">
          <div className="brand-logo-wrap">
            <Brand small />
          </div>
          <button
            aria-label="Close menu"
            onClick={() => setDrawer(false)}
            style={{ background: "none", border: "none", fontSize: "1.4rem", color: "var(--heading)", cursor: "pointer" }}
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="drawer-links-list">
          {links.map(([href, key, icon]) => (
            <a key={href} href={href} className="drawer-link" onClick={() => setDrawer(false)}>
              <i className={`fa-solid ${icon}`}></i> <T k={key} />
            </a>
          ))}
          <a href={`tel:${tel}`} className="drawer-link" onClick={() => setDrawer(false)}>
            <i className="fa-solid fa-phone"></i> {display}
          </a>
        </div>
        <div style={{ marginTop: 24 }}>
          <button
            className="btn btn-primary"
            style={{ width: "100%" }}
            onClick={() => {
              setDrawer(false);
              openBooking();
            }}
          >
            <T k="nav_book_btn" />
          </button>
        </div>
      </aside>
    </>
  );
}
