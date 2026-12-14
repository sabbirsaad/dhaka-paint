import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dhaka Paint | Painting your vision with precision",
  description: "Bangladesh's most trusted professional painting, waterproofing and surface makeover platform.",
  icons: { icon: "/assets/images/logo.jpg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="bn-BD" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
