import { getForms, getSubmissions } from "@/lib/db";
import SubmissionsView from "@/components/admin/SubmissionsView";
import { getT } from "@/lib/admin/lang-server";
import { IconDownload } from "@/components/admin/Icons";

const LIMIT = 500;

export default async function SubmissionsPage({ searchParams }: { searchParams: Promise<{ form?: string }> }) {
  const { form } = await searchParams;
  const formId = form ? Number(form) || undefined : undefined;
  const forms = getForms();
  const all = getSubmissions(formId);
  const t = await getT();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{t("nav.submissions")}</h1>
          <p>{t("subs.intro")}</p>
        </div>
        <a className="btn btn-export" href={`/api/admin/submissions/export${formId ? `?form=${formId}` : ""}`}>
          <IconDownload />
          {t("subs.export")}
        </a>
      </div>
      <SubmissionsView forms={forms} formId={formId ?? null} submissions={all.slice(0, LIMIT)} total={all.length} limit={LIMIT} />
    </>
  );
}
