import Link from "next/link";
import { SECTIONS } from "@/lib/sections";
import { getCards } from "@/lib/db";
import { num, sectionText } from "@/lib/admin/i18n";
import { getT } from "@/lib/admin/lang-server";

export default async function CardsIndex() {
  const t = await getT();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{t("nav.cards")}</h1>
          <p>{t("cards.intro")}</p>
        </div>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
        {SECTIONS.map((s) => {
          const all = getCards(s.key, { includeHidden: true });
          const st = sectionText(s, t.lang);
          return (
            <Link key={s.key} href={`/admin/cards/${s.key}`} className="stat">
              <b>{num(t.lang, all.length)}</b>
              <span>
                <strong style={{ color: "var(--dark)" }}>{st.title}</strong>
                <br />
                {st.description}
              </span>
            </Link>
          );
        })}
      </div>
    </>
  );
}
