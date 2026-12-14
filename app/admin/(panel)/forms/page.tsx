import Link from "next/link";
import { getForms } from "@/lib/db";
import { submissionCountsByForm } from "@/lib/admin/queries";
import { num, pickL } from "@/lib/admin/i18n";
import { getT } from "@/lib/admin/lang-server";
import { IconEdit, IconPlus } from "@/components/admin/Icons";

export default async function FormsPage() {
  const t = await getT();
  const lang = t.lang;
  const forms = getForms();
  const counts = submissionCountsByForm();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{t("nav.forms")}</h1>
          <p>
            {t("forms.introA")}
            <code className="k">booking</code>
            {t("forms.introB")}
          </p>
        </div>
        <Link href="/admin/forms/new" className="btn btn-primary">
          <IconPlus />
          {t("forms.new")}
        </Link>
      </div>
      {forms.length === 0 ? (
        <div className="card empty">{t("forms.empty")}</div>
      ) : (
        <div className="table-wrap">
          <table className="stack">
            <thead>
              <tr>
                <th>{t("col.title")}</th>
                <th>{t("col.slug")}</th>
                <th>{t("col.fields")}</th>
                <th>{t("col.submissions")}</th>
                <th>{t("col.status")}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {forms.map((f) => {
                const c = counts[f.id];
                return (
                  <tr key={f.id}>
                    <td data-label={t("col.title")}>
                      <Link href={`/admin/forms/${f.id}`}>
                        <b>{pickL(f.title, f.slug, lang)}</b>
                      </Link>
                    </td>
                    <td data-label={t("col.slug")}><code className="k">{f.slug}</code></td>
                    <td data-label={t("col.fields")}>{num(lang, f.fields.length)}</td>
                    <td data-label={t("col.submissions")}>
                      <Link href={`/admin/submissions?form=${f.id}`}>{num(lang, c?.total ?? 0)}</Link>
                      {c?.unread ? <span className="badge badge-primary" style={{ marginLeft: 6 }}>{t("shell.newCount", { n: c.unread })}</span> : null}
                    </td>
                    <td data-label={t("col.status")}>
                      <span className={"badge " + (f.active ? "badge-ok" : "badge-off")}>{f.active ? t("status.active") : t("status.inactive")}</span>
                    </td>
                    <td>
                      <Link className="btn btn-sm" href={`/admin/forms/${f.id}`}><IconEdit />{t("common.edit")}</Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
