import Link from "next/link";
import { notFound } from "next/navigation";
import { getForm } from "@/lib/db";
import { submissionCountsByForm } from "@/lib/admin/queries";
import FormEditor from "@/components/admin/FormEditor";
import { pickL } from "@/lib/admin/i18n";
import { getT } from "@/lib/admin/lang-server";

export default async function EditForm({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const form = id === "new" ? null : getForm(Number(id));
  if (id !== "new" && !form) notFound();
  const subCount = form ? submissionCountsByForm()[form.id]?.total ?? 0 : 0;
  const t = await getT();
  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumbs">
            <Link href="/admin/forms">{t("nav.forms")}</Link> / {form ? pickL(form.title, form.slug, t.lang) : t("common.new")}
          </div>
          <h1>{form ? t("forms.editTitle") : t("forms.newTitle")}</h1>
        </div>
      </div>
      <FormEditor form={form} submissionCount={subCount} />
    </>
  );
}
