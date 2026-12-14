import Link from "next/link";
import { notFound } from "next/navigation";
import { SECTION_MAP } from "@/lib/sections";
import { getCard } from "@/lib/db";
import { isSectionKey } from "@/lib/admin/validate";
import { num, sectionText } from "@/lib/admin/i18n";
import { getT } from "@/lib/admin/lang-server";
import CardEditor from "@/components/admin/CardEditor";

export default async function EditCard({ params }: { params: Promise<{ section: string; id: string }> }) {
  const { section, id } = await params;
  if (!isSectionKey(section)) notFound();
  const spec = SECTION_MAP[section];
  let card = null;
  if (id !== "new") {
    card = getCard(Number(id));
    if (!card || card.section !== section) notFound();
  }
  const t = await getT();
  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumbs">
            <Link href="/admin/cards">{t("nav.cards")}</Link> / <Link href={`/admin/cards/${section}`}>{sectionText(spec, t.lang).title}</Link> /{" "}
            {card ? `#${num(t.lang, card.id)}` : t("common.new")}
          </div>
          <h1>{card ? t("cards.editTitle") : t("cards.newTitle")}</h1>
        </div>
      </div>
      <CardEditor spec={spec} card={card} />
    </>
  );
}
