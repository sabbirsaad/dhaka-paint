"use client";

import { useEffect, useState } from "react";
import { useSite, s } from "./context";
import { T } from "./T";
import { Brand } from "./Header";

export function CtaBanner() {
  const { openBooking, plain } = useSite();
  return (
    <section className="cta-banner-section">
      <div className="container cta-banner-card">
        <div className="cta-text">
          <T as="h2" k="cta_title" />
          <T as="p" k="cta_subtitle" />
        </div>
        <div className="cta-actions">
          <button className="btn btn-white btn-lg" onClick={() => openBooking()}>
            <i className="fa-solid fa-calendar-check"></i>
            <T k="cta_btn_book" />
          </button>
          <a href={`tel:${plain("contact_phone", "+8801620565801")}`} className="btn btn-call btn-lg">
            <i className="fa-solid fa-phone"></i>
            <T k="cta_btn_call" />
          </a>
        </div>
      </div>
    </section>
  );
}

function Rights() {
  const { t, has, plain } = useSite();
  const rights = t("footer_rights");
  if (!has("footer_powered_text")) {
    return rights.includes("<") ? <div dangerouslySetInnerHTML={{ __html: rights }} /> : <div>{rights}</div>;
  }
  // admin-editable "powered by" credit: strip the credit from the copyright line and rebuild it from the footer_powered_* keys
  const base = rights.replace(/\s*Powered by\s*<a[^>]*>[\s\S]*?<\/a>\.?/i, "").trim();
  const text = t("footer_powered_text");
  const url = plain("footer_powered_url");
  const m = text.match(/^(Powered by\s+)(.+)$/i);
  const link = (label: string) =>
    url ? (
      <a href={url} target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)", fontWeight: 600 }}>
        {label}
      </a>
    ) : (
      <span>{label}</span>
    );
  return (
    <div>
      <span dangerouslySetInnerHTML={{ __html: base }} /> {m ? <>{m[1]}{link(m[2])}</> : link(text)}
    </div>
  );
}

export function Footer() {
  const { cards, l, t, plain, openBooking } = useSite();
  const wa = plain("contact_whatsapp", "8801620565801");
  const tel = plain("contact_phone", "+8801620565801");
  const email = plain("contact_email", "info@dhakapaint.com.bd");
  const quick: [string, string][] = [
    ["#home", "nav_home"],
    ["#calculator", "nav_calculator"],
    ["#process", "nav_process"],
    ["#why-us", "nav_why_us"],
    ["#visualizer", "nav_visualizer"],
    ["#gallery", "nav_gallery"],
    ["#faqs", "nav_faqs"],
  ];
  const socials: [string, string, string][] = [
    [plain("social_facebook", "https://facebook.com"), "fa-facebook-f", "Facebook"],
    [plain("social_instagram", "https://instagram.com"), "fa-instagram", "Instagram"],
    [`https://wa.me/${wa}`, "fa-whatsapp", "WhatsApp"],
    [plain("social_youtube", "https://youtube.com"), "fa-youtube", "YouTube"],
  ];
  return (
    <footer className="main-footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-col footer-brand">
          <div className="brand-logo-wrap">
            <Brand small dark />
          </div>
          <T as="p" k="footer_desc" />
          <div className="footer-socials">
            {socials.map(([href, icon, title]) => (
              <a key={title} href={href} target="_blank" rel="noopener noreferrer" className="social-btn" title={title} aria-label={title}>
                <i className={`fa-brands ${icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <T as="h4" k="footer_quick_links" />
          <div className="footer-links-list">
            {quick.map(([href, key]) => (
              <a key={href} href={href}>
                <i className="fa-solid fa-angle-right"></i> <T k={key} />
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <T as="h4" k="footer_services_list" />
          <div className="footer-links-list">
            {cards("services").map((c) => (
              <a
                key={c.id}
                href="#services"
                onClick={(e) => {
                  e.preventDefault();
                  openBooking({ service: s(c.data.key) });
                }}
              >
                <i className="fa-solid fa-angle-right"></i> <span>{l(c.data.title)}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-col">
          <T as="h4" k="footer_contact_title" />
          <div className="footer-contact-info">
            <div className="contact-row">
              <i className="fa-solid fa-location-dot"></i>
              <T k="footer_office_addr" />
            </div>
            <div className="contact-row">
              <i className="fa-solid fa-phone"></i>
              <a href={`tel:${tel}`}>{t("contact_phone_display", "+৮৮০ ১৬২০-৫৬৫৮০১", "+880 1620-565801")}</a>
            </div>
            <div className="contact-row">
              <i className="fa-solid fa-envelope"></i>
              <a href={`mailto:${email}`} style={{ overflowWrap: "anywhere" }}>{email}</a>
            </div>
            <div className="contact-row">
              <i className="fa-solid fa-clock"></i>
              <T k="footer_hours" d={["শনিবার - বৃহস্পতিবার: সকাল ৯টা - রাত ৯টা", "Saturday - Thursday: 9 AM - 9 PM"]} />
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-bottom">
        <Rights />
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap" }}>
          <a href="#faqs"><T k="footer_terms" d={["শর্তাবলী", "Terms"]} /></a>
          <span>•</span>
          <a href="#faqs"><T k="footer_warranty" d={["ওয়ারেন্টি পলিসি", "Warranty Policy"]} /></a>
          <span>•</span>
          <a href="#faqs"><T k="footer_privacy" d={["গোপনীয়তা নীতি", "Privacy Policy"]} /></a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const { plain, t } = useSite();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const wa = plain("contact_whatsapp", "8801620565801");
  const msg = encodeURIComponent(t("whatsapp_float_msg", "Hello Dhaka Paint! I want to get a free quote for my home."));
  return (
    <div className="floating-actions-bar">
      <a href={`https://wa.me/${wa}?text=${msg}`} target="_blank" rel="noopener noreferrer" className="floating-btn floating-whatsapp" title="Chat on WhatsApp" aria-label="WhatsApp">
        <i className="fa-brands fa-whatsapp"></i>
      </a>
      <a href={`tel:${plain("contact_phone", "+8801620565801")}`} className="floating-btn floating-call" title="Call" aria-label="Call">
        <i className="fa-solid fa-phone"></i>
      </a>
      <button className={`floating-btn back-to-top${show ? " show" : ""}`} title="Back to top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
        <i className="fa-solid fa-arrow-up"></i>
      </button>
    </div>
  );
}

export function Toast() {
  const { toast } = useSite();
  return (
    <div className={`toast-msg${toast.show ? " show" : ""}`} role="status" aria-live="polite">
      <div className="toast-icon">
        <i className="fa-solid fa-circle-check"></i>
      </div>
      <div className="toast-content">
        <h5>{toast.title}</h5>
        <p>{toast.message}</p>
      </div>
    </div>
  );
}
