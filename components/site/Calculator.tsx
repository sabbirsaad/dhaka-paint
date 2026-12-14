"use client";

import { useState } from "react";
import { useSite, n, s } from "./context";
import { T } from "./T";

export function Calculator() {
  const { cards, l, num, lang, openBooking, t, form } = useSite();
  const services = cards("calc_services");
  const sizes = cards("calc_sizes");
  const finishes = cards("calc_finishes");
  const perks = cards("calc_inclusions");

  const defService = (services.find((c) => s(c.data.key) === "fresh") ?? services[0])?.id ?? -1;
  const defSize = sizes.find((c) => n(c.data.default) === 1) ?? sizes[0];
  const defFinish = (finishes.find((c) => n(c.data.default) === 1) ?? finishes[0])?.id ?? -1;

  const [serviceId, setServiceId] = useState<number>(defService);
  const [area, setArea] = useState<number>(defSize ? n(defSize.data.area, 1450) : 1450);
  const [presetId, setPresetId] = useState<number | null>(defSize?.id ?? null);
  const [finishId, setFinishId] = useState<number>(defFinish);

  const srv = services.find((c) => c.id === serviceId) ?? services[0];
  const fin = finishes.find((c) => c.id === finishId) ?? finishes[0];

  const baseRate = srv ? n(srv.data.baseRate, 23.4) : 23.4;
  const areaMult = srv ? n(srv.data.areaMultiplier, 3.5) : 3.5;
  const mult = fin ? n(fin.data.multiplier, 1.35) : 1.35;

  const wallArea = Math.round(area * areaMult);
  const rate = baseRate * mult;
  const totalMin = Math.round((wallArea * rate * 0.95) / 500) * 500;
  const totalMax = Math.round((wallArea * rate * 1.06) / 500) * 500;

  const unitFull = lang === "bn" ? "স্কয়ার ফিট" : "sq ft";
  const unitWall = lang === "bn" ? "বর্গফুট" : "sq ft";
  const price = `৳ ${num(totalMin)} - ৳ ${num(totalMax)}`;

  const bookThis = () => {
    const srvName = srv ? l(srv.data.label) : "";
    const finName = fin ? l(fin.data.title) : "";
    const notes = `Calculator Estimate: ${srvName}, Property Size: ${area} sqft, Finish: ${finName}. Estimated: ${price}`;
    // map calculator service keys onto booking-form options (repaint/fresh -> interior ...)
    const key = srv ? s(srv.data.key) : "";
    const sel = form?.fields.find((f) => f.type === "select");
    const vals = new Set((sel?.options ?? []).map((o) => o.value));
    const alias: Record<string, string> = { repaint: "interior", fresh: "interior" };
    const service = vals.has(key) ? key : vals.has(alias[key]) ? alias[key] : undefined;
    openBooking({ service, notes });
  };

  return (
    <section className="calculator-section" id="calculator">
      <div className="container">
        <div className="text-center">
          <T k="calc_tag" className="section-tag" />
          <T as="h2" k="calc_title" className="section-title" />
          <T as="p" k="calc_subtitle" className="section-subtitle" />
        </div>

        <div className="calc-card">
          <div className="calc-card-grid">
            <div className="calc-inputs-pane">
              <div className="calc-step-group">
                <div className="calc-step-title">
                  <span className="step-num">{num(1)}</span>
                  <T k="calc_step1" />
                </div>
                <div className="calc-pill-grid">
                  {services.map((c) => (
                    <label className="calc-pill-opt" key={c.id}>
                      <input type="radio" name="calc_service" value={s(c.data.key)} checked={c.id === srv?.id} onChange={() => setServiceId(c.id)} />
                      <div className="calc-pill-label">
                        <i className={s(c.data.icon) || "fa-solid fa-paint-roller"}></i>
                        <span>{l(c.data.label)}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="calc-step-group">
                <div className="calc-step-title">
                  <span className="step-num">{num(2)}</span>
                  <T k="calc_step2" />
                </div>
                <div className="size-presets">
                  {sizes.map((c) => (
                    <button
                      type="button"
                      key={c.id}
                      className={`size-btn${presetId === c.id ? " active" : ""}`}
                      onClick={() => {
                        setPresetId(c.id);
                        setArea(n(c.data.area));
                      }}
                    >
                      {l(c.data.label)}
                    </button>
                  ))}
                </div>
                <div className="slider-wrap">
                  <div className="slider-header">
                    <T k="calc_size_label" style={{ fontSize: "0.9rem", fontWeight: 600 }} />
                    <span className="slider-val">
                      {num(area)} {unitFull}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={4500}
                    step={50}
                    value={area}
                    className="custom-range"
                    aria-label="Carpet area"
                    onChange={(e) => {
                      setArea(parseInt(e.target.value, 10));
                      setPresetId(null);
                    }}
                  />
                </div>
              </div>

              <div className="calc-step-group">
                <div className="calc-step-title">
                  <span className="step-num">{num(3)}</span>
                  <T k="calc_step3" />
                </div>
                <div className="finish-grid">
                  {finishes.map((c) => (
                    <div
                      key={c.id}
                      className={`finish-card${c.id === fin?.id ? " active" : ""}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setFinishId(c.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setFinishId(c.id);
                        }
                      }}
                    >
                      <h5>{l(c.data.title)}</h5>
                      <p>{l(c.data.desc)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="calc-summary-pane">
              <div>
                <div className="summary-header">
                  <T as="h4" k="calc_sum_title" />
                  <T as="p" k="calc_sum_subtitle" />
                </div>

                <div className="estimate-box">
                  <T as="div" k="calc_sum_est_label" className="est-label" />
                  <div className="est-price">{price}</div>
                  <T as="div" k="calc_sum_note" className="est-note" />
                </div>

                <div className="summary-breakdown">
                  <div className="breakdown-row">
                    <T k="calc_row_area" />
                    <span>
                      ~ {num(wallArea)} {unitWall}
                    </span>
                  </div>
                  <div className="breakdown-row">
                    <T k="calc_row_prep" />
                    <T k="calc_val_included" />
                  </div>
                  <div className="breakdown-row">
                    <T k="calc_row_supervision" />
                    <T k="calc_val_included" />
                  </div>
                  <div className="breakdown-row">
                    <T k="calc_row_warranty" />
                    <T k="calc_val_2yrs" />
                  </div>
                </div>

                <div className="summary-perks">
                  {perks.map((c) => (
                    <div className="perk-item" key={c.id}>
                      <i className={s(c.data.icon) || "fa-solid fa-circle-check"}></i> <span>{l(c.data.text)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button className="btn btn-primary btn-lg" style={{ width: "100%" }} onClick={bookThis}>
                <i className="fa-solid fa-calendar-check"></i>
                {t("calc_btn_book")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
