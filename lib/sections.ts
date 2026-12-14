// Field specs for every card section. The admin card editor is driven by this file,
// the seed must produce `data` objects matching it, and the public site reads these fields.
import type { SectionKey } from "./types";

export type FieldSpec =
  | { name: string; label: string; kind: "l-text" } // localized single line -> L
  | { name: string; label: string; kind: "l-textarea" } // localized multi line -> L
  | { name: string; label: string; kind: "l-list" } // localized list of lines -> L[]
  | { name: string; label: string; kind: "text"; help?: string } // plain string
  | { name: string; label: string; kind: "number"; step?: number } // number
  | { name: string; label: string; kind: "color" }; // hex string

export type SectionSpec = {
  key: SectionKey;
  title: string;
  description: string;
  hasImage: boolean;
  fields: FieldSpec[];
  /** field used as the card's display name in admin lists */
  titleField: string;
};

const icon = (label = "Icon (Font Awesome class)"): FieldSpec => ({
  name: "icon",
  label,
  kind: "text",
  help: "e.g. fa-solid fa-shield-halved",
});

export const SECTIONS: SectionSpec[] = [
  {
    key: "trust_badges",
    title: "Hero Trust Badges",
    description: "Small badges under the hero buttons.",
    hasImage: false,
    titleField: "title",
    fields: [
      icon(),
      { name: "title", label: "Title", kind: "l-text" },
      { name: "sub", label: "Subtitle", kind: "l-text" },
    ],
  },
  {
    key: "services",
    title: "Services",
    description: "Service cards in the Our Services section (also used in nav dropdown, footer and booking form).",
    hasImage: true,
    titleField: "title",
    fields: [
      { name: "key", label: "Key (machine id)", kind: "text", help: "e.g. interior" },
      icon(),
      { name: "badge", label: "Badge", kind: "l-text" },
      { name: "title", label: "Title", kind: "l-text" },
      { name: "desc", label: "Description", kind: "l-textarea" },
      { name: "bullets", label: "Bullet points (one per line)", kind: "l-list" },
      { name: "price_label", label: "Price label (e.g. Starts from)", kind: "l-text" },
      { name: "price", label: "Price (e.g. ৳ 18 / sq ft)", kind: "l-text" },
      { name: "button", label: "Button label", kind: "l-text" },
    ],
  },
  {
    key: "calc_services",
    title: "Calculator: Service Types",
    description: "Step 1 options in the cost calculator.",
    hasImage: false,
    titleField: "label",
    fields: [
      { name: "key", label: "Key (machine id)", kind: "text", help: "e.g. repaint, fresh" },
      icon(),
      { name: "label", label: "Label", kind: "l-text" },
      { name: "baseRate", label: "Base rate (BDT per sq ft)", kind: "number", step: 0.1 },
      { name: "areaMultiplier", label: "Wall-area multiplier (x carpet area)", kind: "number", step: 0.01 },
    ],
  },
  {
    key: "calc_sizes",
    title: "Calculator: Size Presets",
    description: "Step 2 preset buttons (BHK sizes).",
    hasImage: false,
    titleField: "label",
    fields: [
      { name: "label", label: "Label (e.g. 3 BHK)", kind: "l-text" },
      { name: "area", label: "Carpet area (sq ft)", kind: "number" },
      { name: "default", label: "Default selected (1 = yes)", kind: "number" },
    ],
  },
  {
    key: "calc_finishes",
    title: "Calculator: Paint Grades",
    description: "Step 3 finish / quality cards.",
    hasImage: false,
    titleField: "title",
    fields: [
      { name: "key", label: "Key (machine id)", kind: "text" },
      icon(),
      { name: "title", label: "Title", kind: "l-text" },
      { name: "desc", label: "Description", kind: "l-textarea" },
      { name: "multiplier", label: "Price multiplier", kind: "number", step: 0.01 },
      { name: "default", label: "Default selected (1 = yes)", kind: "number" },
    ],
  },
  {
    key: "calc_inclusions",
    title: "Calculator: Inclusions",
    description: "Checklist shown in the budget summary.",
    hasImage: false,
    titleField: "text",
    fields: [icon(), { name: "text", label: "Text", kind: "l-text" }],
  },
  {
    key: "process",
    title: "Work Process Steps",
    description: "The 4-step process section.",
    hasImage: false,
    titleField: "title",
    fields: [
      icon(),
      { name: "step", label: "Step number label", kind: "l-text" },
      { name: "title", label: "Title", kind: "l-text" },
      { name: "desc", label: "Description", kind: "l-textarea" },
    ],
  },
  {
    key: "features",
    title: "Why Us Features",
    description: "Feature cards in the Why Dhaka Paint section.",
    hasImage: false,
    titleField: "title",
    fields: [
      icon(),
      { name: "title", label: "Title", kind: "l-text" },
      { name: "desc", label: "Description", kind: "l-textarea" },
    ],
  },
  {
    key: "swatches",
    title: "Color Studio Swatches",
    description: "Colors in the color visualizer.",
    hasImage: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Color name", kind: "l-text" },
      { name: "code", label: "Shade code (e.g. 0398P)", kind: "text" },
      { name: "hex", label: "Hex color", kind: "color" },
    ],
  },
  {
    key: "gallery_filters",
    title: "Gallery Filters",
    description: "Filter chips above the gallery. Key 'all' shows everything.",
    hasImage: false,
    titleField: "label",
    fields: [
      { name: "key", label: "Key (matches gallery category)", kind: "text" },
      { name: "label", label: "Label", kind: "l-text" },
    ],
  },
  {
    key: "gallery",
    title: "Gallery Projects",
    description: "Recent work cards.",
    hasImage: true,
    titleField: "title",
    fields: [
      { name: "category", label: "Category key (matches a filter key)", kind: "text" },
      { name: "tag", label: "Tag", kind: "l-text" },
      { name: "title", label: "Title", kind: "l-text" },
      { name: "location", label: "Location", kind: "l-text" },
    ],
  },
  {
    key: "partners",
    title: "Partner Brands",
    description: "Approved paint partner brand names.",
    hasImage: false,
    titleField: "name",
    fields: [{ name: "name", label: "Name", kind: "l-text" }],
  },
  {
    key: "testimonials",
    title: "Testimonials",
    description: "Customer reviews.",
    hasImage: false,
    titleField: "name",
    fields: [
      { name: "name", label: "Name", kind: "l-text" },
      { name: "avatar", label: "Avatar initials", kind: "l-text" },
      { name: "location", label: "Location", kind: "l-text" },
      { name: "project", label: "Project type", kind: "l-text" },
      { name: "text", label: "Review text", kind: "l-textarea" },
      { name: "rating", label: "Rating (1-5)", kind: "number" },
    ],
  },
  {
    key: "faqs",
    title: "FAQs",
    description: "Questions & answers.",
    hasImage: false,
    titleField: "q",
    fields: [
      { name: "q", label: "Question", kind: "l-text" },
      { name: "a", label: "Answer", kind: "l-textarea" },
    ],
  },
];

export const SECTION_MAP = Object.fromEntries(SECTIONS.map((s) => [s.key, s])) as Record<SectionKey, SectionSpec>;
