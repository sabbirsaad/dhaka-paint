/* eslint-disable @next/next/no-page-custom-font */
import "./site.css";
import type { Metadata } from "next";
import { getFavicon, getPlain } from "@/lib/db";

const DEFAULT_TITLE = "Dhaka Paint | Painting your vision with precision";
const DEFAULT_DESCRIPTION = "Bangladesh's most trusted professional painting, waterproofing and surface makeover platform.";

// Tab title and search description come from Admin → Content → Brand, so they can be changed without code.
export async function generateMetadata(): Promise<Metadata> {
  const title = getPlain("site_title", DEFAULT_TITLE);
  const description = getPlain("site_description", DEFAULT_DESCRIPTION);
  const icon = getFavicon();
  return { title, description, openGraph: { title, description }, icons: { icon, shortcut: icon, apple: icon } };
}

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Apply the saved theme (or the system preference) before first paint to avoid a light flash. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `try{var t=localStorage.getItem("mrcolor_theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`,
        }}
      />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        precedence="default"
      />
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        precedence="default"
      />
      {children}
    </>
  );
}
