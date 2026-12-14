// Shared data contract for the whole app (public site, admin, seed).
// Localized strings are always stored as { bn, en }.

export type Lang = "bn" | "en";
export type L = { bn: string; en: string };

/** A single editable text/setting. Key == the data-i18n key from reference/main.js where applicable. */
export type ContentRow = {
  key: string;
  group: string; // admin grouping, e.g. "Top Bar", "Hero", "Calculator"
  label: string; // human label for admin
  type: "text" | "textarea" | "html" | "image" | "url" | "plain"; // "plain" = not localized (bn == en)
  bn: string;
  en: string;
  sort: number;
};

export type CardRow<T = Record<string, unknown>> = {
  id: number;
  section: SectionKey;
  sort: number;
  visible: boolean;
  image: string | null;
  data: T;
};

export type SectionKey =
  | "trust_badges"
  | "services"
  | "calc_services"
  | "calc_sizes"
  | "calc_finishes"
  | "calc_inclusions"
  | "process"
  | "features"
  | "swatches"
  | "gallery_filters"
  | "gallery"
  | "partners"
  | "testimonials"
  | "faqs";

export type FormFieldType = "text" | "tel" | "email" | "number" | "date" | "select" | "textarea";

export type FormField = {
  name: string; // machine key, unique within form
  label: L;
  placeholder: L;
  type: FormFieldType;
  required: boolean;
  options?: { value: string; label: L }[]; // for select
};

export type FormDef = {
  id: number;
  slug: string; // e.g. "booking"
  title: L;
  description: L;
  submit_label: L;
  success_title: L;
  success_message: L;
  fields: FormField[];
  active: boolean;
};

export type Submission = {
  id: number;
  form_id: number;
  data: Record<string, string>;
  created_at: string; // ISO
  is_read: boolean;
};
