import Link from "next/link";
import { SECTIONS } from "@/lib/sections";
import { countUnread, getCards, getForms, getSubmissions } from "@/lib/db";
import { fmtDhaka } from "@/lib/admin/common";
import { num, pickL, sectionText } from "@/lib/admin/i18n";
import { getT } from "@/lib/admin/lang-server";
import Avatar, { nameFieldOf } from "@/components/admin/Avatar";

export default async function Dashboard() {
  const t = await getT();
  const lang = t.lang;
  const n = (v: number) => num(lang, v);
  const forms = getForms();
  const subs = getSubmissions();
  const unread = countUnread();
  const formName = new Map(forms.map((f) => [f.id, f]));
  const totalCards = SECTIONS.reduce((c, s) => c + getCards(s.key, { includeHidden: true }).length, 0);
  const latest = subs.slice(0, 5);

  return (
    <>
      <div className="page-head">
        <div>
          <h1>{t("nav.dashboard")}</h1>
          <p>{t("dash.intro")}</p>
        </div>
      </div>

      <div className="grid grid-stats">
        <Link href="/admin/submissions" className={"stat" + (unread ? " hot" : "")}>
          <b>{n(unread)}</b>
          <span>{t("dash.unread")}</span>
        </Link>
        <Link href="/admin/submissions" className="stat">
          <b>{n(subs.length)}</b>
          <span>{t("dash.total")}</span>
        </Link>
        <Link href="/admin/forms" className="stat">
          <b>{n(forms.length)}</b>
          <span>{t("nav.forms")}</span>
        </Link>
        <Link href="/admin/cards" className="stat">
          <b>{n(totalCards)}</b>
          <span>{t("dash.cardsIn", { n: SECTIONS.length })}</span>
        </Link>
      </div>

      <div className="section-title">
        <h2>{t("dash.latest")}</h2>
        <Link href="/admin/submissions">{t("dash.viewAll")}</Link>
      </div>
      {latest.length === 0 ? (
        <div className="card empty">{t("common.noSubs")}</div>
      ) : (
        <div className="table-wrap">
          <table className="stack">
            <thead>
              <tr>
                <th>{t("col.date")}</th>
                <th>{t("col.form")}</th>
                <th>{t("col.details")}</th>
                <th>{t("col.status")}</th>
              </tr>
            </thead>
            <tbody>
              {latest.map((s) => {
                const f = formName.get(s.form_id);
                const nk = nameFieldOf(f?.fields);
                const who = nk ? s.data[nk] : "";
                const summary = Object.entries(s.data)
                  .filter(([, v]) => v)
                  .slice(0, 3)
                  .map(([k, v]) => {
                    const fl = f?.fields.find((x) => x.name === k);
                    return `${fl ? pickL(fl.label, k, lang) : k}: ${v}`;
                  })
                  .join(" · ");
                return (
                  <tr key={s.id} className={s.is_read ? "" : "unread"}>
                    <td data-label={t("col.date")}>{fmtDhaka(s.created_at, lang)}</td>
                    <td data-label={t("col.form")}>{f ? pickL(f.title, f.slug, lang) : s.form_slug}</td>
                    <td data-label={t("col.details")}>
                      <div className="cell">
                        {who ? (
                          <span className="who">
                            <Avatar name={who} />
                            <span>{summary}</span>
                          </span>
                        ) : (
                          summary || "—"
                        )}
                      </div>
                    </td>
                    <td data-label={t("col.status")}>
                      <span className={"badge " + (s.is_read ? "badge-off" : "badge-primary")}>{s.is_read ? t("status.read") : t("status.new")}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="section-title">
        <h2>{t("dash.perSection")}</h2>
      </div>
      <div className="grid grid-stats">
        {SECTIONS.map((s) => {
          const all = getCards(s.key, { includeHidden: true });
          const hidden = all.filter((c) => !c.visible).length;
          return (
            <Link key={s.key} href={`/admin/cards/${s.key}`} className="stat">
              <b>{n(all.length)}</b>
              <span>
                {sectionText(s, lang).title}
                {hidden ? t("dash.hidden", { n: hidden }) : ""}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
