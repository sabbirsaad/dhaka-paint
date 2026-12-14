import { getAllContent } from "@/lib/db";
import ContentEditor from "@/components/admin/ContentEditor";
import { getT } from "@/lib/admin/lang-server";

export default async function ContentPage() {
  const t = await getT();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{t("nav.content")}</h1>
          <p>{t("content.intro")}</p>
        </div>
      </div>
      <ContentEditor rows={getAllContent()} />
    </>
  );
}
