import type { Metadata } from "next";
import "./admin.css";
import { getAdminLang } from "@/lib/admin/lang-server";
import { AdminLangProvider } from "@/components/admin/AdminLang";
import { getBrand, getFavicon } from "@/lib/db";

// The admin tab title follows the brand name set in Admin → Content → Brand.
export async function generateMetadata(): Promise<Metadata> {
  const icon = getFavicon();
  return { title: `${getBrand().name} Admin`, robots: { index: false, follow: false }, icons: { icon, shortcut: icon, apple: icon } };
}

export default async function AdminRootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getAdminLang();
  return (
    <div className="admin-root" lang={lang}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      {/* eslint-disable-next-line @next/next/no-page-custom-font */}
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      />
      <AdminLangProvider lang={lang}>{children}</AdminLangProvider>
    </div>
  );
}
