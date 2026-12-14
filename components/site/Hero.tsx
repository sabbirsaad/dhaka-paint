"use client";

import { useSite, s } from "./context";
import { T } from "./T";

export function Hero() {
  const { cards, l, openBooking, plain } = useSite();
  const badges = cards("trust_badges");
  const logo = plain("logo", "/assets/images/logo.jpg");
  const heroImg = plain("hero_image", "/assets/images/hero-room.jpg");
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            <T k="hero_badge" className="hero-badge-text" />
          </div>

          <h1 className="hero-title">
            <T k="hero_title_part1" />{" "}
            <T k="hero_title_highlight" className="gradient-text" />
          </h1>

          <T as="p" k="hero_subtitle" className="hero-subtitle" />

          <div className="hero-buttons">
            <button className="btn btn-primary btn-lg" onClick={() => openBooking()}>
              <i className="fa-solid fa-calendar-check"></i>
              <T k="hero_btn_book" />
            </button>
            <a href="#calculator" className="btn btn-outline btn-lg">
              <i className="fa-solid fa-calculator"></i>
              <T k="hero_btn_calc" />
            </a>
          </div>

          <div className="hero-trust-bar">
            {badges.map((c) => (
              <div className="trust-item" key={c.id}>
                <div className="trust-icon">
                  <i className={s(c.data.icon) || "fa-solid fa-shield-halved"}></i>
                </div>
                <div className="trust-text">
                  <h4>{l(c.data.title)}</h4>
                  <p>{l(c.data.sub)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-main-card">
            <img src={heroImg} alt="Modern Beautiful Painted Living Room" />
            <div className="hero-top-chip">
              <i className="fa-solid fa-award"></i>
              <T k="hero_floating_badge" />
            </div>
            <div className="hero-floating-badge">
              <img src={logo} alt="Mascot" className="floating-mascot-thumb" />
              <div className="floating-badge-text">
                <T as="h5" k="hero_stat_homes" />
                <p>
                  <span className="stars">★★★★★</span>
                  <T k="hero_stat_rating" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
