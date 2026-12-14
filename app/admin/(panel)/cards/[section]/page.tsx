import Link from "next/link";
import { notFound } from "next/navigation";
import { SECTION_MAP } from "@/lib/sections";
import { getCards } from "@/lib/db";
import { isSectionKey } from "@/lib/admin/validate";
import { sectionText } from "@/lib/admin/i18n";
import { getT } from "@/lib/admin/lang-server";
import CardList from "@/components/admin/CardList";
import { IconPlus } from "@/components/admin/Icons";

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!isSectionKey(section)) notFound();
  const t = await getT();
  const st = sectionText(SECTION_MAP[section], t.lang);
  const cards = getCards(section, { includeHidden: true });
  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumbs">
            <Link href="/admin/cards">{t("nav.cards")}</Link> / {st.title}
          </div>
          <h1>{st.title}</h1>
          <p>{st.description}</p>
        </div>
        <Link href={`/admin/cards/${section}/new`} className="btn btn-primary">
          <IconPlus />
          {t("cards.add")}
        </Link>
      </div>
      <CardList section={section} cards={cards} />
    </>
  );
}
