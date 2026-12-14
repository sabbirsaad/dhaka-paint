// Admin panel interface language (English / Bangla). Client-safe: no server imports.
// This translates the admin UI only. The site's own content is still edited in both languages.

export type AdminLang = "en" | "bn";
export const ADMIN_LANG_COOKIE = "mrcolor_admin_lang";
export const isAdminLang = (v: unknown): v is AdminLang => v === "en" || v === "bn";

/** [English, Bangla]. Placeholders like {n} are filled by t(); numbers become Bangla digits in Bangla. */
const UI = {
  // shell / navigation
  "nav.dashboard": ["Dashboard", "ড্যাশবোর্ড"],
  "nav.content": ["Content", "কনটেন্ট"],
  "nav.cards": ["Cards", "কার্ড"],
  "nav.forms": ["Forms", "ফর্ম"],
  "nav.submissions": ["Submissions", "সাবমিশন"],
  "nav.account": ["Account", "অ্যাকাউন্ট"],
  "shell.admin": ["{brand} Admin", "{brand} অ্যাডমিন"],
  "shell.panel": ["Admin panel", "অ্যাডমিন প্যানেল"],
  "shell.navLabel": ["Admin navigation", "অ্যাডমিন নেভিগেশন"],
  "shell.openMenu": ["Open menu", "মেনু খুলুন"],
  "shell.newCount": ["{n} new", "{n}টি নতুন"],
  "shell.viewSite": ["View site", "সাইট দেখুন"],
  "shell.collapse": ["Collapse sidebar", "সাইডবার ছোট করুন"],
  "shell.expand": ["Expand sidebar", "সাইডবার বড় করুন"],
  "shell.logout": ["Logout", "লগআউট"],
  "lang.label": ["Language", "ভাষা"],

  // common
  "common.save": ["Save", "সেভ করুন"],
  "common.saved": ["Saved", "সেভ হয়েছে"],
  "common.saving": ["Saving…", "সেভ হচ্ছে…"],
  "common.cancel": ["Cancel", "বাতিল"],
  "common.back": ["Back", "ফিরে যান"],
  "common.edit": ["Edit", "এডিট"],
  "common.delete": ["Delete", "মুছুন"],
  "common.remove": ["Remove", "সরান"],
  "common.close": ["Close", "বন্ধ করুন"],
  "common.new": ["New", "নতুন"],
  "common.moveUp": ["Move up", "উপরে সরান"],
  "common.moveDown": ["Move down", "নিচে সরান"],
  "common.preview": ["Preview", "প্রিভিউ"],
  "common.noSubs": ["No submissions yet.", "এখনও কোনো সাবমিশন নেই।"],
  "col.date": ["Date", "তারিখ"],
  "col.form": ["Form", "ফর্ম"],
  "col.details": ["Details", "বিস্তারিত"],
  "col.status": ["Status", "অবস্থা"],
  "col.title": ["Title", "শিরোনাম"],
  "col.slug": ["Slug", "স্লাগ"],
  "col.fields": ["Fields", "ফিল্ড"],
  "col.submissions": ["Submissions", "সাবমিশন"],
  "status.read": ["read", "পঠিত"],
  "status.new": ["new", "নতুন"],
  "status.active": ["active", "সক্রিয়"],
  "status.inactive": ["inactive", "নিষ্ক্রিয়"],

  // dashboard
  "dash.intro": ["Overview of your site content and incoming requests.", "আপনার সাইটের কনটেন্ট ও নতুন অনুরোধের সারসংক্ষেপ।"],
  "dash.unread": ["Unread submissions", "অপঠিত সাবমিশন"],
  "dash.total": ["Total submissions", "মোট সাবমিশন"],
  "dash.cardsIn": ["Cards in {n} sections", "{n}টি সেকশনে কার্ড"],
  "dash.latest": ["Latest submissions", "সাম্প্রতিক সাবমিশন"],
  "dash.viewAll": ["View all", "সব দেখুন"],
  "dash.perSection": ["Cards per section", "সেকশন অনুযায়ী কার্ড"],
  "dash.hidden": [" ({n} hidden)", " ({n}টি লুকানো)"],

  // content editor
  "content.intro": ["Edit the text and settings shown across the public site.", "পাবলিক সাইটে দেখানো লেখা ও সেটিংস এখানে সম্পাদনা করুন।"],
  "content.empty": ["No content rows yet.", "এখনও কোনো কনটেন্ট নেই।"],
  "content.search": ["Search by key, label or text…", "কি, লেবেল বা লেখা দিয়ে খুঁজুন…"],
  "content.collapseAll": ["Collapse all", "সব বন্ধ করুন"],
  "content.expandAll": ["Expand all", "সব খুলুন"],
  "content.edited": ["{n} edited", "{n}টি পরিবর্তিত"],
  "content.saveGroup": ["Save this group", "এই গ্রুপ সেভ করুন"],
  "content.nothing": ["Nothing to save.", "সেভ করার মতো কিছু নেই।"],
  "content.unsaved": ["{n} unsaved change(s)", "{n}টি পরিবর্তন এখনও সেভ হয়নি"],
  "content.allSaved": ["All changes saved", "সব পরিবর্তন সেভ হয়েছে"],
  "content.saveAll": ["Save all", "সব সেভ করুন"],
  "content.saveAllN": ["Save all ({n})", "সব সেভ করুন ({n})"],
  "content.urlPh": ["https://… or /path", "https://… অথবা /path"],

  // image field
  "img.none": ["No image", "কোনো ছবি নেই"],
  "img.pathPh": ["/uploads/… or /assets/… or https://…", "/uploads/… অথবা /assets/… অথবা https://…"],
  "img.upload": ["Upload image", "ছবি আপলোড করুন"],
  "img.uploading": ["Uploading…", "আপলোড হচ্ছে…"],
  "img.failed": ["Upload failed", "আপলোড ব্যর্থ হয়েছে"],
  "img.help": ["JPG, PNG, GIF, WebP, AVIF or ICO, max 5 MB.", "JPG, PNG, GIF, WebP, AVIF বা ICO, সর্বোচ্চ ৫ MB।"],

  // cards
  "cards.intro": ["Every repeating block of the site, by section.", "সাইটের সব পুনরাবৃত্ত ব্লক, সেকশন অনুযায়ী।"],
  "cards.add": ["Add card", "কার্ড যোগ করুন"],
  "cards.empty": ["No cards yet. Use “Add card” to create one.", "এখনও কোনো কার্ড নেই। নতুন কার্ড তৈরি করতে “কার্ড যোগ করুন” ব্যবহার করুন।"],
  "cards.untitled": ["Card #{id}", "কার্ড #{id}"],
  "cards.visible": ["Visible", "দৃশ্যমান"],
  "cards.hidden": ["Hidden", "লুকানো"],
  "cards.duplicate": ["Duplicate", "ডুপ্লিকেট"],
  "cards.confirmDeleteNamed": ["Delete \"{name}\"? This cannot be undone.", "\"{name}\" মুছে ফেলবেন? এটি আর ফেরানো যাবে না।"],
  "cards.confirmDelete": ["Delete this card? This cannot be undone.", "এই কার্ডটি মুছে ফেলবেন? এটি আর ফেরানো যাবে না।"],
  "cards.editTitle": ["Edit card", "কার্ড এডিট"],
  "cards.newTitle": ["New card", "নতুন কার্ড"],
  "cards.enterNumber": ["{field}: enter a number", "{field}: একটি সংখ্যা লিখুন"],
  "cards.listHelp": ["One item per line. Line N in বাংলা pairs with line N in English.", "প্রতি লাইনে একটি আইটেম। বাংলার N নম্বর লাইন English-এর N নম্বর লাইনের সাথে মিলবে।"],
  "cards.image": ["Image", "ছবি"],
  "cards.visibleOnSite": ["Visible on site", "সাইটে দেখাবে"],
  "cards.saveBack": ["Save & back", "সেভ করে ফিরে যান"],
  "cards.create": ["Create card", "কার্ড তৈরি করুন"],

  // forms
  "forms.introA": ["Define forms and their fields. The public site uses the form with slug ", "ফর্ম ও তার ফিল্ড তৈরি করুন। পাবলিক সাইট "],
  "forms.introB": [".", " slug-এর ফর্মটি ব্যবহার করে।"],
  "forms.new": ["New form", "নতুন ফর্ম"],
  "forms.empty": ["No forms yet.", "এখনও কোনো ফর্ম নেই।"],
  "forms.editTitle": ["Edit form", "ফর্ম এডিট"],
  "forms.newTitle": ["New form", "নতুন ফর্ম"],
  "forms.f.title": ["Title", "শিরোনাম"],
  "forms.f.description": ["Description", "বিবরণ"],
  "forms.f.submit_label": ["Submit button label", "সাবমিট বাটনের লেখা"],
  "forms.f.success_title": ["Success title", "সফল হলে শিরোনাম"],
  "forms.f.success_message": ["Success message", "সফল হলে বার্তা"],
  "forms.fixNames": ["Fix field names: unique, using only a-z, 0-9 and _", "ফিল্ডের নাম ঠিক করুন: প্রতিটি আলাদা হতে হবে, শুধু a-z, 0-9 ও _ ব্যবহার করা যাবে"],
  "forms.confirmDelete": ["Delete this form and its {n} submission(s)? This cannot be undone.", "এই ফর্ম ও এর {n}টি সাবমিশন মুছে ফেলবেন? এটি আর ফেরানো যাবে না।"],
  "forms.bookingWarnA": ["The public site uses the form with slug ", "পাবলিক সাইট "],
  "forms.bookingWarnB": [
    ". Keep this slug, and keep field names the site expects (changing or removing them can break the booking form).",
    " slug-এর ফর্মটি ব্যবহার করে। এই slug এবং সাইটের প্রয়োজনীয় ফিল্ডের নাম অপরিবর্তিত রাখুন (এগুলো বদলালে বা মুছলে বুকিং ফর্ম কাজ নাও করতে পারে)।",
  ],
  "forms.settings": ["Settings", "সেটিংস"],
  "forms.slugHelp": ["Lowercase letters, numbers, - and _. Used by the site to find this form.", "ছোট হাতের অক্ষর, সংখ্যা, - ও _। সাইট এটি দিয়ে ফর্মটি খুঁজে পায়।"],
  "forms.activeCheck": ["Active (accepts submissions)", "সক্রিয় (সাবমিশন গ্রহণ করবে)"],
  "forms.fieldsCount": ["Fields ({n})", "ফিল্ড ({n})"],
  "forms.addField": ["Add field", "ফিল্ড যোগ করুন"],
  "forms.noFields": ["No fields yet.", "এখনও কোনো ফিল্ড নেই।"],
  "forms.required": ["Required", "আবশ্যক"],
  "forms.requiredBadge": ["required", "আবশ্যক"],
  "forms.removeField": ["Remove field \"{name}\"? Existing submissions keep their values.", "\"{name}\" ফিল্ডটি সরাবেন? আগের সাবমিশনের তথ্য থেকে যাবে।"],
  "forms.nameKey": ["Name (key)", "নাম (কি)"],
  "forms.nameRule": ["Must be unique, [a-z0-9_] only", "আলাদা হতে হবে, শুধু [a-z0-9_]"],
  "forms.type": ["Type", "ধরন"],
  "forms.label": ["Label", "লেবেল"],
  "forms.placeholder": ["Placeholder", "প্লেসহোল্ডার"],
  "forms.options": ["Options", "অপশন"],
  "forms.optValue": ["value", "ভ্যালু"],
  "forms.optBn": ["বাংলা label", "বাংলা লেবেল"],
  "forms.optEn": ["English label", "English লেবেল"],
  "forms.optUp": ["Option up", "অপশন উপরে"],
  "forms.optDown": ["Option down", "অপশন নিচে"],
  "forms.optRemove": ["Remove option", "অপশন সরান"],
  "forms.addOption": ["Add option", "অপশন যোগ করুন"],
  "forms.selectPh": ["Select…", "বাছাই করুন…"],
  "forms.deleteForm": ["Delete form", "ফর্ম মুছুন"],
  "forms.save": ["Save form", "ফর্ম সেভ করুন"],
  "forms.create": ["Create form", "ফর্ম তৈরি করুন"],
  "ftype.text": ["Text", "লেখা"],
  "ftype.tel": ["Phone", "ফোন"],
  "ftype.email": ["Email", "ইমেইল"],
  "ftype.number": ["Number", "সংখ্যা"],
  "ftype.date": ["Date", "তারিখ"],
  "ftype.select": ["Dropdown", "ড্রপডাউন"],
  "ftype.textarea": ["Long text", "বড় লেখা"],

  // submissions
  "subs.intro": ["Requests received through your site's forms.", "আপনার সাইটের ফর্মের মাধ্যমে আসা অনুরোধ।"],
  "subs.export": ["Export CSV", "CSV এক্সপোর্ট"],
  "subs.filter": ["Filter by form", "ফর্ম অনুযায়ী ফিল্টার"],
  "subs.allForms": ["All forms", "সব ফর্ম"],
  "subs.count": ["{n} submission(s)", "{n}টি সাবমিশন"],
  "subs.showing": [", showing latest {limit} (CSV has all)", ", সর্বশেষ {limit}টি দেখানো হচ্ছে (CSV-তে সব আছে)"],
  "subs.title": ["Submission #{id}", "সাবমিশন #{id}"],
  "subs.dhaka": ["(Dhaka)", "(ঢাকা)"],
  "subs.markRead": ["Mark read", "পঠিত হিসেবে চিহ্নিত করুন"],
  "subs.markUnread": ["Mark unread", "অপঠিত হিসেবে চিহ্নিত করুন"],
  "subs.confirmDelete": ["Delete this submission? This cannot be undone.", "এই সাবমিশনটি মুছে ফেলবেন? এটি আর ফেরানো যাবে না।"],
  "subs.call": ["Call", "কল করুন"],

  // account / password
  "acc.signedInA": ["Signed in as ", ""],
  "acc.signedInB": [".", " হিসেবে লগইন করা আছেন।"],
  "acc.defaultWarn": ["You are using the default password. Change it before putting the site online.", "আপনি ডিফল্ট পাসওয়ার্ড ব্যবহার করছেন। সাইট অনলাইনে দেওয়ার আগে এটি বদলে নিন।"],
  "acc.noteA": ["Changing the password signs out every other device. A password set here replaces the one in the ", "পাসওয়ার্ড বদলালে অন্য সব ডিভাইস থেকে লগআউট হয়ে যাবে। এখানে সেট করা পাসওয়ার্ড "],
  "acc.noteB": [" file.", " ফাইলের পাসওয়ার্ডের জায়গা নেবে।"],
  "pw.title": ["Change password", "পাসওয়ার্ড পরিবর্তন"],
  "pw.current": ["Current password", "বর্তমান পাসওয়ার্ড"],
  "pw.new": ["New password", "নতুন পাসওয়ার্ড"],
  "pw.min": ["At least {n} characters.", "কমপক্ষে {n} অক্ষর।"],
  "pw.confirm": ["Confirm new password", "নতুন পাসওয়ার্ড আবার লিখুন"],
  "pw.submit": ["Change password", "পাসওয়ার্ড পরিবর্তন করুন"],
  "pw.mismatch": ["The new passwords don't match.", "নতুন পাসওয়ার্ড দুটি মেলেনি।"],
  "pw.fillAll": ["Please fill in all three fields.", "তিনটি ঘরই পূরণ করুন।"],
  "pw.tooShort": ["The new password must be at least {n} characters.", "নতুন পাসওয়ার্ড কমপক্ষে {n} অক্ষরের হতে হবে।"],
  "pw.tooLong": ["The new password must be at most {n} characters.", "নতুন পাসওয়ার্ড সর্বোচ্চ {n} অক্ষরের হতে পারে।"],
  "pw.wrongCurrent": ["Your current password is incorrect.", "বর্তমান পাসওয়ার্ড সঠিক নয়।"],
  "pw.same": ["The new password must be different from the current one.", "নতুন পাসওয়ার্ড বর্তমানটি থেকে আলাদা হতে হবে।"],
  "pw.changed": ["Password changed. Other devices have been signed out.", "পাসওয়ার্ড পরিবর্তন হয়েছে। অন্য সব ডিভাইস থেকে লগআউট করা হয়েছে।"],

  // login
  "login.subtitle": ["Admin sign in", "অ্যাডমিন লগইন"],
  "login.username": ["Username", "ইউজারনেম"],
  "login.password": ["Password", "পাসওয়ার্ড"],
  "login.signIn": ["Sign in", "লগইন করুন"],
  "login.signingIn": ["Signing in…", "লগইন হচ্ছে…"],
  "login.invalid": ["Invalid username or password", "ইউজারনেম বা পাসওয়ার্ড ভুল"],
  "login.failed": ["Login failed", "লগইন ব্যর্থ হয়েছে"],
  "login.network": ["Network error", "নেটওয়ার্ক সমস্যা"],
  "login.badRequest": ["Bad request", "অনুরোধটি সঠিক নয়"],
  "login.welcome": ["Welcome back", "আবার স্বাগতম"],
  "login.hint": ["Sign in to manage your website.", "ওয়েবসাইট পরিচালনা করতে লগইন করুন।"],
  "login.showPassword": ["Show password", "পাসওয়ার্ড দেখান"],
  "login.hidePassword": ["Hide password", "পাসওয়ার্ড লুকান"],
  "login.panelTitle": ["Your whole website, in one place.", "আপনার পুরো ওয়েবসাইট, এক জায়গায়।"],
  "login.panelText": ["Update content, cards, forms and bookings in Bangla and English.", "বাংলা ও ইংরেজিতে কনটেন্ট, কার্ড, ফর্ম ও বুকিং আপডেট করুন।"],

  // server action results
  "act.expired": ["Your session has expired. Please sign in again.", "আপনার সেশনের মেয়াদ শেষ। আবার লগইন করুন।"],
  "act.error": ["Something went wrong", "কিছু একটা সমস্যা হয়েছে"],
  "act.savedItems": ["Saved {n} item(s)", "{n}টি আইটেম সেভ হয়েছে"],
  "act.invalid": ["Invalid payload", "ডেটা সঠিক নয়"],
  "act.invalidItem": ["Invalid item", "আইটেম সঠিক নয়"],
  "act.unknownKey": ["Unknown key: {key}", "অজানা কি: {key}"],
  "act.tooLong": ["Value too long: {key}", "লেখা অনেক বড়: {key}"],
  "act.unknownSection": ["Unknown section", "অজানা সেকশন"],
  "act.cardNotFound": ["Card not found", "কার্ড পাওয়া যায়নি"],
  "act.duplicated": ["Duplicated (hidden until you enable it)", "ডুপ্লিকেট তৈরি হয়েছে (চালু না করা পর্যন্ত লুকানো থাকবে)"],
  "act.orderStale": ["Order is out of date, reload the page", "ক্রম পুরোনো হয়ে গেছে, পেজটি রিলোড করুন"],
  "act.slugUsed": ["Slug \"{slug}\" is already used by another form", "\"{slug}\" slug অন্য একটি ফর্মে ব্যবহৃত হচ্ছে"],
  "act.formNotFound": ["Form not found", "ফর্ম পাওয়া যায়নি"],

  // validation
  "v.expectedL": ["{what}: expected bn/en text", "{what}: বাংলা/English লেখা প্রয়োজন"],
  "v.tooLong": ["{what}: too long", "{what}: লেখা অনেক বড়"],
  "v.imgInvalid": ["Invalid image path", "ছবির পাথ সঠিক নয়"],
  "v.imgFormat": ["Image must be a /path or http(s) URL", "ছবি অবশ্যই /path অথবা http(s) URL হতে হবে"],
  "v.invalidData": ["Invalid data", "ডেটা সঠিক নয়"],
  "v.expectedList": ["{what}: expected a list", "{what}: তালিকা প্রয়োজন"],
  "v.expectedText": ["{what}: expected text", "{what}: লেখা প্রয়োজন"],
  "v.number": ["{what}: must be a number", "{what}: সংখ্যা হতে হবে"],
  "v.hex": ["{what}: must be a hex color like #E11D48", "{what}: #E11D48-এর মতো হেক্স রং হতে হবে"],
  "v.invalidForm": ["Invalid form", "ফর্ম সঠিক নয়"],
  "v.slug": ["Slug must be lowercase letters, numbers, - or _", "slug-এ শুধু ছোট হাতের অক্ষর, সংখ্যা, - বা _ থাকতে পারে"],
  "v.invalidFields": ["Invalid fields", "ফিল্ড সঠিক নয়"],
  "v.fieldInvalid": ["Field {i}: invalid", "ফিল্ড {i}: সঠিক নয়"],
  "v.fieldName": ["Field {i}: name must match [a-z0-9_]", "ফিল্ড {i}: নামে শুধু [a-z0-9_] থাকতে পারে"],
  "v.dupName": ["Duplicate field name \"{name}\"", "\"{name}\" নামের ফিল্ড একাধিকবার আছে"],
  "v.badType": ["Field \"{name}\": invalid type", "\"{name}\" ফিল্ড: ধরন সঠিক নয়"],
  "v.fieldLabel": ["Field \"{name}\" label", "\"{name}\" ফিল্ডের লেবেল"],
  "v.fieldPh": ["Field \"{name}\" placeholder", "\"{name}\" ফিল্ডের প্লেসহোল্ডার"],
  "v.needOption": ["Field \"{name}\": add at least one option", "\"{name}\" ফিল্ড: অন্তত একটি অপশন যোগ করুন"],
  "v.optValue": ["Field \"{name}\": option value required", "\"{name}\" ফিল্ড: অপশনের ভ্যালু দিতে হবে"],
  "v.optLabel": ["Field \"{name}\" option label", "\"{name}\" ফিল্ডের অপশন লেবেল"],
  "v.dupOpt": ["Field \"{name}\": duplicate option value \"{value}\"", "\"{name}\" ফিল্ড: \"{value}\" ভ্যালুটি একাধিকবার আছে"],

  // uploads
  "up.invalid": ["Invalid upload", "আপলোড সঠিক নয়"],
  "up.noFile": ["No file", "কোনো ফাইল দেওয়া হয়নি"],
  "up.type": ["Only JPG, PNG, GIF, WebP, AVIF or ICO images are allowed", "শুধু JPG, PNG, GIF, WebP, AVIF বা ICO ছবি দেওয়া যাবে"],
  "up.size": ["File is larger than 5 MB", "ফাইলটি ৫ MB-এর চেয়ে বড়"],
  "up.empty": ["Empty file", "ফাইলটি খালি"],
} as const satisfies Record<string, readonly [string, string]>;

export type UIKey = keyof typeof UI;
export type T = ((key: UIKey, vars?: Record<string, string | number>) => string) & { lang: AdminLang };

const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
export const toBnDigits = (s: string) => s.replace(/\d/g, (d) => BN_DIGITS[Number(d)]);

/** Format a number for display in the admin UI language. */
export function num(lang: AdminLang, n: number | string): string {
  return lang === "bn" ? toBnDigits(String(n)) : String(n);
}

export function makeT(lang: AdminLang): T {
  const i = lang === "bn" ? 1 : 0;
  const t = ((key: UIKey, vars?: Record<string, string | number>) => {
    let s: string = UI[key]?.[i] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(typeof v === "number" ? num(lang, v) : v);
    return s;
  }) as T;
  t.lang = lang;
  return t;
}

/* ---------- names that come from lib/sections.ts and the content table (stored in English) ---------- */

const SECTION_BN: Record<string, [string, string]> = {
  trust_badges: ["হিরো ট্রাস্ট ব্যাজ", "হিরো সেকশনের বাটনের নিচের ছোট ব্যাজ।"],
  services: ["সেবাসমূহ", "‘আমাদের সেবা’ সেকশনের সার্ভিস কার্ড (মেনুর ড্রপডাউন, ফুটার ও বুকিং ফর্মেও ব্যবহৃত হয়)।"],
  calc_services: ["ক্যালকুলেটর: সেবার ধরন", "খরচ ক্যালকুলেটরের ধাপ ১-এর অপশন।"],
  calc_sizes: ["ক্যালকুলেটর: সাইজ প্রিসেট", "ধাপ ২-এর প্রিসেট বাটন (BHK সাইজ)।"],
  calc_finishes: ["ক্যালকুলেটর: রঙের গ্রেড", "ধাপ ৩-এর ফিনিশ / মানের কার্ড।"],
  calc_inclusions: ["ক্যালকুলেটর: অন্তর্ভুক্ত সুবিধা", "বাজেট সারাংশে দেখানো চেকলিস্ট।"],
  process: ["কাজের ধাপ", "৪ ধাপের কাজের পদ্ধতি সেকশন।"],
  features: ["আমাদের বিশেষত্ব", "‘কেন আমরা’ সেকশনের ফিচার কার্ড।"],
  swatches: ["কালার স্টুডিওর রং", "কালার ভিজ্যুয়ালাইজারের রংগুলো।"],
  gallery_filters: ["গ্যালারি ফিল্টার", "গ্যালারির উপরের ফিল্টার বাটন। 'all' কি দিলে সব দেখাবে।"],
  gallery: ["গ্যালারি প্রজেক্ট", "সাম্প্রতিক কাজের কার্ড।"],
  partners: ["পার্টনার ব্র্যান্ড", "অনুমোদিত পেইন্ট পার্টনার ব্র্যান্ডের নাম।"],
  testimonials: ["গ্রাহকের মতামত", "গ্রাহকদের রিভিউ।"],
  faqs: ["সাধারণ প্রশ্ন", "প্রশ্ন ও উত্তর।"],
};

export function sectionText(spec: { key: string; title: string; description: string }, lang: AdminLang) {
  const bn = lang === "bn" ? SECTION_BN[spec.key] : undefined;
  return { title: bn?.[0] ?? spec.title, description: bn?.[1] ?? spec.description };
}

/** Card field labels, keyed by their English label in lib/sections.ts. */
const FIELD_BN: Record<string, string> = {
  "Icon (Font Awesome class)": "আইকন (Font Awesome ক্লাস)",
  Title: "শিরোনাম",
  Subtitle: "সাবটাইটেল",
  "Key (machine id)": "কি (মেশিন আইডি)",
  Badge: "ব্যাজ",
  Description: "বিবরণ",
  "Bullet points (one per line)": "বুলেট পয়েন্ট (প্রতি লাইনে একটি)",
  "Price label (e.g. Starts from)": "দামের লেবেল (যেমন: শুরু মাত্র)",
  "Price (e.g. ৳ 18 / sq ft)": "দাম (যেমন: ৳ 18 / বর্গফুট)",
  "Button label": "বাটনের লেখা",
  Label: "লেবেল",
  "Base rate (BDT per sq ft)": "মূল রেট (প্রতি বর্গফুটে টাকা)",
  "Wall-area multiplier (x carpet area)": "দেয়ালের ক্ষেত্রফলের গুণক (× কার্পেট এরিয়া)",
  "Label (e.g. 3 BHK)": "লেবেল (যেমন: 3 BHK)",
  "Carpet area (sq ft)": "কার্পেট এরিয়া (বর্গফুট)",
  "Default selected (1 = yes)": "ডিফল্ট হিসেবে নির্বাচিত (1 = হ্যাঁ)",
  "Price multiplier": "দামের গুণক",
  Text: "লেখা",
  "Step number label": "ধাপ নম্বরের লেবেল",
  "Color name": "রঙের নাম",
  "Shade code (e.g. 0398P)": "শেড কোড (যেমন: 0398P)",
  "Hex color": "হেক্স রং",
  "Key (matches gallery category)": "কি (গ্যালারির ক্যাটাগরির সাথে মিলবে)",
  "Category key (matches a filter key)": "ক্যাটাগরি কি (কোনো ফিল্টারের কি-এর সাথে মিলবে)",
  Tag: "ট্যাগ",
  Location: "লোকেশন",
  Name: "নাম",
  "Avatar initials": "অ্যাভাটারের আদ্যক্ষর",
  "Project type": "প্রজেক্টের ধরন",
  "Review text": "রিভিউয়ের লেখা",
  "Rating (1-5)": "রেটিং (1-5)",
  Question: "প্রশ্ন",
  Answer: "উত্তর",
};

export function fieldText(label: string, lang: AdminLang): string {
  return (lang === "bn" && FIELD_BN[label]) || label;
}

/** Help lines in lib/sections.ts are examples ("e.g. …"); only the lead-in needs translating. */
export function helpText(help: string, lang: AdminLang): string {
  return lang === "bn" ? help.replace(/^e\.g\.\s*/, "যেমন: ") : help;
}

const GROUP_BN: Record<string, string> = {
  "Booking Form": "বুকিং ফর্ম",
  Brand: "ব্র্যান্ড",
  Calculator: "ক্যালকুলেটর",
  "Call To Action": "কল টু অ্যাকশন",
  "Color Studio": "কালার স্টুডিও",
  Contact: "যোগাযোগ",
  FAQ: "সাধারণ প্রশ্ন",
  Footer: "ফুটার",
  Gallery: "গ্যালারি",
  Hero: "হিরো সেকশন",
  Navigation: "নেভিগেশন মেনু",
  Partners: "পার্টনার",
  Process: "কাজের পদ্ধতি",
  Services: "সেবাসমূহ",
  Social: "সোশ্যাল মিডিয়া",
  Testimonials: "গ্রাহকের মতামত",
  "Top Bar": "টপ বার",
  "Why Us": "কেন আমরা",
};

export function groupName(group: string, lang: AdminLang): string {
  return (lang === "bn" && GROUP_BN[group]) || group;
}

/** Content field labels, keyed by content key (labels are stored in English in the database). */
const CONTENT_BN: Record<string, string> = {
  modal_title: "বুকিং ফর্মের শিরোনাম",
  modal_subtitle: "বুকিং ফর্মের সাবটাইটেল",
  brand_name: "ব্র্যান্ডের নাম",
  brand_tagline: "ব্র্যান্ডের ট্যাগলাইন",
  logo: "লোগো",
  favicon: "ফেভিকন (ব্রাউজার ট্যাবের আইকন)। বর্গাকার PNG বা ICO, ৬৪×৬৪ বা বড়। খালি রাখলে লোগো ব্যবহার হবে",
  site_title: "ব্রাউজার ট্যাবের শিরোনাম",
  site_description: "সার্চ বিবরণ (Google-এ দেখায়)",
  calc_tag: "ক্যালকুলেটর ট্যাগ",
  calc_title: "ক্যালকুলেটরের শিরোনাম",
  calc_subtitle: "ক্যালকুলেটরের সাবটাইটেল",
  calc_step1: "ধাপ ১-এর শিরোনাম",
  calc_step2: "ধাপ ২-এর শিরোনাম",
  calc_step3: "ধাপ ৩-এর শিরোনাম",
  calc_size_label: "সাইজ স্লাইডারের লেবেল",
  calc_sum_title: "সারাংশের শিরোনাম",
  calc_sum_subtitle: "সারাংশের সাবটাইটেল",
  calc_sum_est_label: "আনুমানিক খরচের লেবেল",
  calc_sum_note: "আনুমানিক খরচের নিচের নোট",
  calc_row_area: "সারি: দেয়ালের ক্ষেত্রফল",
  calc_row_paint: "সারি: প্রয়োজনীয় রং",
  calc_row_prep: "সারি: সারফেস প্রস্তুতি",
  calc_row_supervision: "সারি: তত্ত্বাবধান",
  calc_row_warranty: "সারি: ওয়ারেন্টি",
  calc_val_included: "মান: ফ্রি অন্তর্ভুক্ত",
  calc_val_2yrs: "মান: ২ বছরের ওয়ারেন্টি",
  calc_btn_book: "ক্যালকুলেটরের বুকিং বাটন",
  cta_title: "CTA শিরোনাম",
  cta_subtitle: "CTA সাবটাইটেল",
  cta_btn_book: "CTA বুকিং বাটন",
  cta_btn_call: "CTA কল বাটন",
  vis_tag: "কালার স্টুডিও ট্যাগ",
  vis_title: "কালার স্টুডিওর শিরোনাম",
  vis_subtitle: "কালার স্টুডিওর সাবটাইটেল",
  vis_wall_label: "অ্যাকসেন্ট ওয়ালের লেবেল",
  vis_side_title: "কালার স্টুডিওর পাশের শিরোনাম",
  vis_side_desc: "কালার স্টুডিওর পাশের লেখা",
  vis_btn_sample: "শেড কার্ড বাটন",
  vis_image: "কালার স্টুডিওর ছবি",
  contact_phone: "ফোন (ডায়াল নম্বর)",
  contact_phone_display: "ফোন (প্রদর্শিত)",
  contact_whatsapp: "হোয়াটসঅ্যাপ নম্বর",
  contact_email: "ইমেইল",
  whatsapp_header_msg: "হোয়াটসঅ্যাপ বার্তা (হেডারের বাটন)",
  whatsapp_float_msg: "হোয়াটসঅ্যাপ বার্তা (ভাসমান বাটন)",
  faq_tag: "প্রশ্নোত্তর ট্যাগ",
  faq_title: "প্রশ্নোত্তরের শিরোনাম",
  faq_subtitle: "প্রশ্নোত্তরের সাবটাইটেল",
  footer_desc: "ফুটারের বিবরণ",
  footer_quick_links: "ফুটার: দ্রুত লিংকের শিরোনাম",
  footer_services_list: "ফুটার: সেবাসমূহের শিরোনাম",
  footer_contact_title: "ফুটার: যোগাযোগের শিরোনাম",
  footer_office_addr: "ফুটার: অফিসের ঠিকানা",
  footer_rights: "ফুটার: কপিরাইট লাইন (HTML)",
  footer_hours: "অফিস সময়",
  footer_terms: "নিচের লিংক: শর্তাবলি",
  footer_warranty: "নিচের লিংক: ওয়ারেন্টি",
  footer_privacy: "নিচের লিংক: গোপনীয়তা",
  footer_powered_text: "Powered by: লেখা",
  footer_powered_url: "Powered by: লিংক",
  gal_tag: "গ্যালারি ট্যাগ",
  gal_title: "গ্যালারির শিরোনাম",
  gal_subtitle: "গ্যালারির সাবটাইটেল",
  hero_badge: "হিরো ব্যাজ",
  hero_title_part1: "হিরো শিরোনাম (প্রথম অংশ)",
  hero_title_highlight: "হিরো শিরোনাম (হাইলাইট অংশ)",
  hero_subtitle: "হিরো সাবটাইটেল",
  hero_btn_book: "হিরো বুকিং বাটন",
  hero_btn_calc: "হিরো ক্যালকুলেটর বাটন",
  hero_stat_homes: "হিরো পরিসংখ্যান: সন্তুষ্ট গ্রাহক",
  hero_stat_rating: "হিরো পরিসংখ্যান: রেটিং",
  hero_floating_badge: "হিরো ভাসমান ব্যাজ",
  hero_image: "হিরো ছবি",
  nav_home: "মেনু: হোম",
  nav_services: "মেনু: আমাদের সেবা",
  nav_calculator: "মেনু: খরচ ক্যালকুলেটর",
  nav_process: "মেনু: কাজের পদ্ধতি",
  nav_why_us: "মেনু: কেন আমরা",
  nav_visualizer: "মেনু: কালার স্টুডিও",
  nav_gallery: "মেনু: সাম্প্রতিক কাজ",
  nav_faqs: "মেনু: সাধারণ প্রশ্ন",
  nav_contact: "মেনু: যোগাযোগ",
  nav_book_btn: "হেডারের বুকিং বাটন",
  part_title: "পার্টনার সেকশনের শিরোনাম",
  proc_tag: "কাজের পদ্ধতি ট্যাগ",
  proc_title: "কাজের পদ্ধতির শিরোনাম",
  proc_subtitle: "কাজের পদ্ধতির সাবটাইটেল",
  srv_tag: "সেবাসমূহ ট্যাগ",
  srv_title: "সেবাসমূহের শিরোনাম",
  srv_subtitle: "সেবাসমূহের সাবটাইটেল",
  srv_btn_quote: "সার্ভিস কার্ডের বাটন",
  social_facebook: "ফেসবুক লিংক",
  social_instagram: "ইনস্টাগ্রাম লিংক",
  social_youtube: "ইউটিউব লিংক",
  test_tag: "গ্রাহকের মতামত ট্যাগ",
  test_title: "গ্রাহকের মতামতের শিরোনাম",
  test_subtitle: "গ্রাহকের মতামতের সাবটাইটেল",
  top_helpline: "হেল্পলাইনের লেখা",
  top_whatsapp: "হোয়াটসঅ্যাপ লিংকের লেখা",
  top_service_area: "সেবা এলাকার লেখা",
  top_free_quote: "ফ্রি কোটেশনের নোটিশ",
  extra_whatsapp_btn: "হেডারের হোয়াটসঅ্যাপ বাটনের লেখা",
  extra_lang_bn: "ভাষা পরিবর্তন: বাংলা",
  extra_lang_en: "ভাষা পরিবর্তন: English",
  why_tag: "কেন আমরা ট্যাগ",
  why_title: "কেন আমরা শিরোনাম",
  why_subtitle: "কেন আমরা সাবটাইটেল",
};

export function contentLabel(key: string, label: string, lang: AdminLang): string {
  return (lang === "bn" && CONTENT_BN[key]) || label;
}

/** Form titles and field labels are stored as {bn, en}; prefer the admin's language. */
export function pickL(l: { bn?: string; en?: string } | undefined, fallback: string, lang: AdminLang): string {
  const first = lang === "bn" ? l?.bn : l?.en;
  const second = lang === "bn" ? l?.en : l?.bn;
  return (first || second || fallback).trim();
}
