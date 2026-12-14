// Copies the local database and uploaded images into demo-data/, so a host without a
// persistent disk (e.g. a Netlify demo) can start from your real content.
// Run it again whenever you change the content locally: npm run demo:snapshot
// Form submissions and admin login settings are left out of the copy.
import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const src = process.env.DATABASE_PATH || path.join(root, "data", "mrcolor.db");
const srcUploads = process.env.UPLOAD_DIR || path.join(root, "data", "uploads");
const outDir = path.join(root, "demo-data");
const outDb = path.join(outDir, "site.db");
const outUploads = path.join(outDir, "uploads");

if (!fs.existsSync(src)) {
  console.error(`No database at ${src}. Start the site locally once first.`);
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outUploads, { recursive: true });

// The backup API gives a consistent single-file copy, including changes still in the WAL file.
const live = new Database(src, { readonly: true });
await live.backup(outDb);
live.close();

const copy = new Database(outDb);
copy.exec("DELETE FROM submissions; DELETE FROM settings;");
copy.pragma("journal_mode = DELETE");
copy.exec("VACUUM");
copy.close();

let n = 0;
if (fs.existsSync(srcUploads)) {
  for (const f of fs.readdirSync(srcUploads)) {
    const p = path.join(srcUploads, f);
    if (fs.statSync(p).isFile()) {
      fs.copyFileSync(p, path.join(outUploads, f));
      n++;
    }
  }
}
console.log(`Snapshot written to demo-data/ (database + ${n} uploaded files).`);
