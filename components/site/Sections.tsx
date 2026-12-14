"use client";

import { useState } from "react";
import { useSite, n, s, lList } from "./context";
import { T } from "./T";

function Head({ p, tag, title, sub, style }: { p: string; tag?: string; title?: string; sub?: string; style?: React.CSSProperties }) {
  return (
    <div className="text-center">
      <T k={tag ?? `${p}_tag`} className="section-tag" style={style} />
      <T as="h2" k={title ?? `${p}_title`} className="section-title" />
      <T as="p" k={sub ?? `${p}_subtitle`} className="section-subtitle" />
    </div>
  );
}

export function Services() {
  const { cards, l, lang, openBooking, t } = useSite();
  return (
    <section className="services-section" id="services">
      <div className="container">
        <Head p="srv" />
        <div className="services-grid">
          {cards("services").map((c) => (
            <div className="service-card" key={c.id}>
              <div className="service-img-wrap">
                {c.image && (
                   
                  <img src={c.image} alt={l(c.data.title)} loading="lazy" />
                )}
                {l(c.data.badge) && <span className="service-badge">{l(c.data.badge)}</span>}
                <div className="service-icon-float">
                  <i className={s(c.data.icon) || "fa-solid fa-paint-roller"}></i>
                </div>
              </div>
              <div className="service-body">
                <h3 className="service-title">{l(c.data.title)}</h3>
                <p className="service-desc">{l(c.data.desc)}</p>
                <ul className="service-features-list">
                  {lList(c.data.bullets, lang).map((b, i) => (
                    <li key={i}>
                      <i className="fa-solid fa-circle-check"></i> <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="service-footer">
                  <div className="service-price-hint">
                    <span>{l(c.data.price_label) || t("extra_price_label", "শুরু মাত্র", "Starts from")}</span>
                    <strong>{l(c.data.price)}</strong>
                  </div>
                  <button className="btn btn-outline btn-sm" onClick={() => openBooking({ service: s(c.data.key) })}>
                    {l(c.data.button) || t("srv_btn_quote")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  const { cards, l } = useSite();
  return (
    <section className="process-section" id="process">
      <div className="container">
        <Head p="proc" />
        <div className="process-grid">
          {cards("process").map((c, i) => (
            <div className="process-card" key={c.id}>
              <div className="process-num-wrap">
                <i className={`${s(c.data.icon) || "fa-solid fa-calendar-days"} process-icon`}></i>
                <span className="step-indicator">{l(c.data.step) || i + 1}</span>
              </div>
              <h4>{l(c.data.title)}</h4>
              <p>{l(c.data.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyUs() {
  const { cards, l } = useSite();
  return (
    <section className="features-section" id="why-us">
      <div className="container">
        <Head p="why" />
        <div className="features-grid">
          {cards("features").map((c) => (
            <div className="feature-box" key={c.id}>
              <div className="feature-icon-box">
                <i className={s(c.data.icon) || "fa-solid fa-tags"}></i>
              </div>
              <h4>{l(c.data.title)}</h4>
              <p>{l(c.data.desc)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ColorStudio() {
  const { cards, l, plain, openBooking } = useSite();
  const swatches = cards("swatches");
  const [activeId, setActiveId] = useState<number | null>(null);
  const active = swatches.find((c) => c.id === activeId) ?? swatches[0];
  const label = (c: typeof active) => (c ? `${l(c.data.name)}${s(c.data.code) ? ` (${s(c.data.code)})` : ""}` : "");
  return (
    <section className="palette-section" id="visualizer">
      <div className="container">
        <Head p="vis" style={{ background: "rgba(225, 29, 72, 0.2)", color: "#FDA4AF" }} />
        <div className="visualizer-wrapper">
          <div className="visualizer-preview-box">
            <div className="visualizer-wall" style={{ backgroundColor: active ? s(active.data.hex) : "#F87171" }}></div>
            <img src={plain("vis_image", plain("hero_image", "/assets/images/hero-room.jpg"))} alt="Living Room Furniture Layer" className="visualizer-furniture-img" />
            <div className="visualizer-badge">
              <i className="fa-solid fa-wand-magic-sparkles" style={{ color: "var(--accent)" }}></i>
              <span>{label(active)}</span>
            </div>
          </div>

          <div className="visualizer-controls">
            <T as="h3" k="vis_side_title" />
            <T as="p" k="vis_side_desc" />
            <div className="palette-swatches-grid">
              {swatches.map((c) => (
                <div
                  key={c.id}
                  className={`color-swatch-item${c.id === active?.id ? " active" : ""}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveId(c.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(c.id);
                    }
                  }}
                >
                  <div className="swatch-circle" style={{ background: s(c.data.hex) }}></div>
                  <div className="swatch-name" title={l(c.data.name)}>{l(c.data.name)}</div>
                  <div className="swatch-code">{s(c.data.hex).toUpperCase()}</div>
                </div>
              ))}
            </div>
            <div>
              <button className="btn btn-primary" onClick={() => openBooking({ service: "color-shade" })}>
                <i className="fa-solid fa-swatchbook"></i>
                <T k="vis_btn_sample" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Gallery() {
  const { cards, l } = useSite();
  const filters = cards("gallery_filters");
  const items = cards("gallery");
  const [filter, setFilter] = useState("all");
  return (
    <>
      <section className="portfolio-section" id="gallery">
        <div className="container">
          <Head p="gal" />
          <div className="gallery-filters">
            {filters.map((f) => {
              const key = s(f.data.key);
              return (
                <button key={f.id} className={`filter-btn${filter === key ? " active" : ""}`} onClick={() => setFilter(key)}>
                  {l(f.data.label)}
                </button>
              );
            })}
          </div>
          <div className="gallery-grid">
            {items
              .filter((c) => filter === "all" || s(c.data.category) === filter)
              .map((c) => (
                <div className="gallery-card" key={c.id}>
                  {c.image && (
                     
                    <img src={c.image} alt={l(c.data.title)} loading="lazy" />
                  )}
                  <div className="gallery-overlay">
                    <span className="gallery-badge">{l(c.data.tag)}</span>
                    <h4 className="gallery-title">{l(c.data.title)}</h4>
                    <div className="gallery-location">
                      <i className="fa-solid fa-location-dot"></i> {l(c.data.location)}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      <section className="partners-section">
        <div className="container partners-inner">
          <T as="div" k="part_title" className="partner-tag-title" />
          <div className="partners-logos-list">
            {cards("partners").map((c) => (
              <div className="partner-logo-pill" key={c.id}>
                <i className="fa-solid fa-circle-check"></i> {l(c.data.name)}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function Testimonials() {
  const { cards, l } = useSite();
  return (
    <section className="testimonials-section">
      <div className="container">
        <Head p="test" />
        <div className="testimonials-grid">
          {cards("testimonials").map((c) => {
            const rating = Math.max(0, Math.min(5, Math.round(n(c.data.rating, 5))));
            const meta = [l(c.data.location), l(c.data.project)].filter(Boolean).join(" • ");
            return (
              <div className="testimonial-card" key={c.id}>
                <div className="testimonial-stars" aria-label={`${rating}/5`}>{"★".repeat(rating)}</div>
                <p className="testimonial-quote">{l(c.data.text)}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{l(c.data.avatar)}</div>
                  <div className="author-meta">
                    <h5>{l(c.data.name)}</h5>
                    <p>{meta}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const { cards, l } = useSite();
  const faqs = cards("faqs");
  const [open, setOpen] = useState<number | null>(faqs[0]?.id ?? null);
  return (
    <section className="faq-section" id="faqs">
      <div className="container">
        <Head p="faq" />
        <div className="faq-wrapper">
          {faqs.map((c) => (
            <div className={`faq-item${open === c.id ? " active" : ""}`} key={c.id}>
              <div
                className="faq-header"
                role="button"
                tabIndex={0}
                aria-expanded={open === c.id}
                onClick={() => setOpen(open === c.id ? null : c.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setOpen(open === c.id ? null : c.id);
                  }
                }}
              >
                <h4>{l(c.data.q)}</h4>
                <div className="faq-icon">
                  <i className="fa-solid fa-chevron-down"></i>
                </div>
              </div>
              <div className="faq-body">
                <p>{l(c.data.a)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
