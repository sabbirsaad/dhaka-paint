# Dhaka Paint — Next.js clone with admin panel

A database-driven clone of mrcolorbd.com, built with Next.js 15 (App Router), React 19, and SQLite (better-sqlite3). The site is bilingual (বাংলা / English) and fully responsive.

## Run

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD and ADMIN_SECRET
npm run dev                  # http://localhost:3000
# production
npm run build && npm start
```

On first start the database is created at `data/mrcolor.db` and seeded from `lib/seed-data.ts`. To reset everything, stop the server and delete `data/mrcolor.db*`.

## Admin

`/admin`. The default login is `admin` / `admin123`. Change it with `ADMIN_USERNAME`, `ADMIN_PASSWORD` and `ADMIN_SECRET` in your env.

- **Account**: change the admin password from the panel. It is stored as a salted scrypt hash in the database and replaces `ADMIN_PASSWORD`; changing it signs out every other device. The username still comes from `ADMIN_USERNAME`.
- **Forgot the password?** Stop the server and run this, then sign in with `ADMIN_PASSWORD` (or `admin123` if unset):

  ```bash
  node -e "require('better-sqlite3')(process.env.DATABASE_PATH || 'data/mrcolor.db').prepare(\"DELETE FROM settings WHERE key IN ('admin_password_hash','sessions_valid_after')\").run()"
  ```

- **Content**: every text and setting on the site (headings, contact info, logo and hero images, social links), in Bangla and English.
- **Cards**: 14 sections (services, calculator options and rates, process, features, swatches, gallery, testimonials, FAQs, and more). Add, edit, duplicate, reorder, hide or delete cards, and upload images.
- **Forms**: edit the booking form's texts and build its fields (type, required, labels, placeholders, select options). You can also create more forms.
- **Submissions**: view, mark read/unread, delete, and export to CSV (opens correctly in Excel, including Bangla).

Uploaded images go to `data/uploads/` and are served at `/uploads/...`.

## Structure

- `lib/db.ts`: schema plus all queries. `lib/types.ts` and `lib/sections.ts` hold the data contract (the card field specs drive the admin editor).
- `app/(site)` and `components/site`: the public site. `app/api/forms/[slug]` is the public form submit endpoint.
- `app/admin`, `components/admin`, `lib/admin`, `app/api/admin`: the admin panel (server actions, guarded by `middleware.ts` plus per-action session checks).
- `reference/`: the original site's HTML, CSS and JS, kept for reference.

## Deploying

SQLite needs a persistent disk, so use a VPS, Docker, Railway, Fly.io or Render with a volume, and point `DATABASE_PATH` at it. Serverless hosts like Vercel won't keep the database between requests.

## Netlify demo (no persistent disk)

`npm run demo:snapshot` copies the local database and uploads into `demo-data/` (without form submissions or admin login settings). Commit/upload that folder. On a host where the database file doesn't exist yet, the site starts from this snapshot, and `/uploads/...` falls back to `demo-data/uploads`. On Netlify set `DATABASE_PATH=/tmp/mrcolor.db`, `UPLOAD_DIR=/tmp/uploads`, `NODE_VERSION=22` and the admin env vars. Edits made on the demo are lost whenever Netlify restarts the function. Run the snapshot again after changing content locally, then redeploy.
