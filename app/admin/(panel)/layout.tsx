import { redirect } from "next/navigation";
import { SECTIONS } from "@/lib/sections";
import { countUnread, getBrand, getCards } from "@/lib/db";
import { isAdmin } from "@/lib/admin/session";
import AdminShell from "@/components/admin/AdminShell";
import { getAdminLang } from "@/lib/admin/lang-server";
import { sectionText } from "@/lib/admin/i18n";
import { SIDEBAR_COOKIE } from "@/lib/admin/common";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const lang = await getAdminLang();
  const sections = SECTIONS.map((s) => ({
    key: s.key,
    title: sectionText(s, lang).title,
    count: getCards(s.key, { includeHidden: true }).length,
  }));
  return (
    <AdminShell
      unread={countUnread()}
      sections={sections}
      brand={getBrand()}
      initialCollapsed={(await cookies()).get(SIDEBAR_COOKIE)?.value === "collapsed"}
    >
      {children}
    </AdminShell>
  );
}
