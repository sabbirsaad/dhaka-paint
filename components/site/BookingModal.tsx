"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormField } from "@/lib/types";
import { useSite } from "./context";

const PAIRABLE = new Set(["text", "tel", "email", "number", "date", "select"]);
const WA_ICON: Record<string, string> = { name: "👤", phone: "📞", area: "📍", service: "🎨", date: "📅", notes: "📝" };

type Vals = Record<string, string>;

export function BookingModal() {
  const { form, lang, l, t, plain, bookingOpen, closeBooking, bookingPrefill, showToast } = useSite();
  const fields = useMemo(() => form?.fields ?? [], [form]);

  const initial = useMemo<Vals>(() => {
    const v: Vals = {};
    for (const f of fields) v[f.name] = f.type === "select" ? f.options?.[0]?.value ?? "" : "";
    return v;
  }, [fields]);

  const [vals, setVals] = useState<Vals>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [today, setToday] = useState<string | undefined>(undefined);
  const firstRef = useRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const d = new Date();
    const p = (x: number) => String(x).padStart(2, "0");
    setToday(`${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`);
  }, []);

  const serviceField = fields.find((f) => f.type === "select");
  const notesField = fields.find((f) => f.name === "notes") ?? [...fields].reverse().find((f) => f.type === "textarea");

  // apply prefill (service preselect / notes) every time the modal is opened through a trigger
  useEffect(() => {
    if (!bookingOpen) return;
    setVals((v) => {
      const next = { ...v };
      if (bookingPrefill.service && serviceField?.options?.some((o) => o.value === bookingPrefill.service)) {
        next[serviceField.name] = bookingPrefill.service;
      }
      if (bookingPrefill.notes && notesField) next[notesField.name] = bookingPrefill.notes;
      return next;
    });
    setErrors({});
    const tm = setTimeout(() => firstRef.current?.focus({ preventScroll: true }), 150);
    return () => clearTimeout(tm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bookingOpen, bookingPrefill.nonce]);

  if (!form) return null;

  const labelOf = (f: FormField) => {
    const lab = l(f.label);
    return f.required && !lab.trim().endsWith("*") ? `${lab} *` : lab;
  };

  const errText = (code: string) => {
    if (code === "required") return lang === "bn" ? "এই তথ্যটি আবশ্যক।" : "This field is required.";
    if (code === "invalid") return lang === "bn" ? "সঠিক তথ্য দিন।" : "Please enter a valid value.";
    return code;
  };

  const set = (name: string, value: string) => {
    setVals((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const { [name]: _drop, ...rest } = e;
      void _drop;
      return rest;
    });
  };

  const renderField = (f: FormField, idx: number) => {
    const id = `bk_${f.name}`;
    const err = errors[f.name];
    const cls = `form-control${err ? " has-error" : ""}`;
    const common = {
      id,
      className: cls,
      value: vals[f.name] ?? "",
      "aria-invalid": !!err,
      "aria-describedby": err ? `${id}_err` : undefined,
    };
    const ref = idx === 0 ? (el: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null) => { firstRef.current = el; } : undefined;
    let control;
    if (f.type === "select") {
      control = (
        <select {...common} ref={ref as never} onChange={(e) => set(f.name, e.target.value)}>
          {(f.options ?? []).map((o) => (
            <option key={o.value} value={o.value}>
              {l(o.label)}
            </option>
          ))}
        </select>
      );
    } else if (f.type === "textarea") {
      control = <textarea {...common} ref={ref as never} rows={3} placeholder={l(f.placeholder)} onChange={(e) => set(f.name, e.target.value)} />;
    } else {
      control = (
        <input
          {...common}
          ref={ref as never}
          type={f.type}
          min={f.type === "date" ? today : undefined}
          inputMode={f.type === "tel" ? "tel" : undefined}
          autoComplete={f.type === "tel" ? "tel" : f.type === "email" ? "email" : f.name === "name" ? "name" : undefined}
          placeholder={l(f.placeholder)}
          onChange={(e) => set(f.name, e.target.value)}
        />
      );
    }
    return (
      <div className="form-group" key={f.name}>
        <label className="form-label" htmlFor={id}>
          {labelOf(f)}
        </label>
        {control}
        {err && (
          <div className="form-error" id={`${id}_err`}>
            {errText(err)}
          </div>
        )}
      </div>
    );
  };

  // lay fields out like the original: pairs of short fields in a .form-row, textareas full width
  const rows: FormField[][] = [];
  for (let i = 0; i < fields.length; i++) {
    const f = fields[i];
    const next = fields[i + 1];
    if (PAIRABLE.has(f.type) && next && PAIRABLE.has(next.type)) {
      rows.push([f, next]);
      i++;
    } else rows.push([f]);
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const local: Record<string, string> = {};
    for (const f of fields) {
      if (f.required && !(vals[f.name] ?? "").trim()) local[f.name] = "required";
    }
    if (Object.keys(local).length) {
      setErrors(local);
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`/api/forms/${form.slug}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vals),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: Record<string, string> };
      if (!res.ok || !json.ok) {
        setErrors(json.errors ?? { _form: lang === "bn" ? "দুঃখিত, জমা দেওয়া যায়নি। আবার চেষ্টা করুন।" : "Sorry, could not submit. Please try again." });
        setBusy(false);
        return;
      }
    } catch {
      setErrors({ _form: lang === "bn" ? "নেটওয়ার্ক সমস্যা। আবার চেষ্টা করুন।" : "Network error. Please try again." });
      setBusy(false);
      return;
    }

    // WhatsApp notification, like the original
    const lines = [`*New Site Inspection Booking - Dhaka Paint*`];
    for (const f of fields) {
      const raw = (vals[f.name] ?? "").trim();
      const shown = f.type === "select" ? f.options?.find((o) => o.value === raw)?.label.en || raw : raw;
      const icon = WA_ICON[f.name] ?? "•";
      lines.push(`${icon} ${f.label.en || f.label.bn}: ${shown || (f.name === "notes" ? "Standard Inspection" : "-")}`);
    }
    const waUrl = `https://wa.me/${plain("contact_whatsapp", "8801620565801")}?text=${encodeURIComponent(lines.join("\n"))}`;

    closeBooking();
    showToast(l(form.success_title), l(form.success_message));
    setVals(initial);
    setErrors({});
    setBusy(false);
    setTimeout(() => window.open(waUrl, "_blank"), 800);
  };

  return (
    <div
      className={`modal-backdrop${bookingOpen ? " active" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && closeBooking()}
      aria-hidden={!bookingOpen}
    >
      <div className="modal-box" role="dialog" aria-modal="true" aria-label={l(form.title)}>
        <div className="modal-header">
          <div>
            <h3>{l(form.title)}</h3>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)", marginTop: 4 }}>{l(form.description)}</p>
          </div>
          <button className="modal-close-btn" aria-label={t("extra_close", "বন্ধ করুন", "Close")} onClick={closeBooking}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="modal-body">
          <form onSubmit={submit} noValidate>
            {rows.map((row) =>
              row.length === 2 ? (
                <div className="form-row" key={row[0].name}>
                  {row.map((f) => renderField(f, fields.indexOf(f)))}
                </div>
              ) : (
                renderField(row[0], fields.indexOf(row[0]))
              )
            )}
            {errors._form && (
              <div className="form-error" style={{ marginBottom: 12 }}>
                {errText(errors._form)}
              </div>
            )}
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }} disabled={busy}>
              <i className={`fa-solid ${busy ? "fa-spinner fa-spin" : "fa-paper-plane"}`}></i>
              {l(form.submit_label)}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
